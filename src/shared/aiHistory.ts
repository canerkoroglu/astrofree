// How a conversation is sent to the AI, shared by the main process (which
// sends it) and the chat panel (which shows its size).
//
// Nothing is sent twice, and each request starts with exactly the same text as
// the one before it, which every provider caches (faster, and cached input is
// billed at a fraction of the price):
// - Chart data goes in full once. When it changes (time moved, another layer)
//   the new question carries only the sections that changed.
// - Knowledge-base entries already given in the conversation are only named.
// - Older messages are shortened (questions to ~400 characters, answers to
//   their first ~600), so a long chat stops growing. This rewrites the start of
//   the text, so it is done for several messages at once, not at every question;
//   chart data then starts again from one full copy.
// Claude Code caches only its system prompt, not the conversation: there the first full copy of the
// chart data stays in the system prompt, and only the newest question with changes carries them.
import type { AiMessage } from './types'

/** At least this many of the newest messages go as they are… */
export const KEEP_FULL = 10
/** …and older ones are shortened this many at a time. */
const SHORTEN_STEP = 6
const OLD_QUESTION = 400
const OLD_ANSWER = 600
const DETACHED_NOTE = '[Chart data was attached to this message; it is in <chart_data> in the system prompt.]'
const OLD_CONTEXT_NOTE = '[Chart data for an earlier moment was sent here; newer data is attached to a later message.]'

function shorten(text: string, max: number): string {
  if (text.length <= max) return text
  // Cut at a paragraph or sentence end near the limit when there is one.
  const cut = text.slice(0, max)
  const at = Math.max(cut.lastIndexOf('\n\n'), cut.lastIndexOf('. '))
  return (at > max * 0.5 ? cut.slice(0, at + 1) : cut).trimEnd() + ' […]'
}

/** The newest question with chart data in front of it. */
export const questionWithContext = (question: string, context: string) =>
  context ? `<chart_data>\n${context}\n</chart_data>\n\n${question}` : question

/** Sections of the chart data: a heading and the lines under it, with the main heading it belongs to. */
function sections(context: string): { parent: string; head: string; text: string }[] {
  let parent = ''
  return context.split(/\n(?=#{1,2} )/).map((text) => {
    const head = text.split('\n', 1)[0].trim()
    if (head.startsWith('# ')) parent = head
    return { parent, head, text: text.trimEnd() }
  })
}

/** What changed since `before`, for a reader who has it: new and changed sections, and the ones that are gone. */
export function contextUpdate(before: string, now: string): string {
  const old = sections(before)
  const cur = sections(now)
  const had = new Set(old.map((s) => s.text))
  const heads = new Set(cur.map((s) => s.head))
  const gone = old.filter((s) => s.head && !heads.has(s.head)).map((s) => s.head)
  const parts: string[] = []
  let under = ''
  for (const s of cur) {
    if (had.has(s.text)) continue
    // A section says which chart it belongs to.
    if (s.parent && s.parent !== s.head && s.parent !== under) parts.push(s.parent)
    under = s.parent
    parts.push(s.text)
  }
  const body = parts.join('\n\n')
  // Mostly different (another partner, other layers): a fresh copy is clearer.
  if (body.length > now.length * 0.6) return `<chart_data>\n${now}\n</chart_data>\n[This replaces all earlier chart data.]`
  return [
    '<chart_data_update>',
    'The chart on screen changed. These sections replace the ones with the same heading in the earlier chart data; sections not listed here are unchanged and still valid.',
    ...(gone.length ? [`No longer valid: ${gone.join(' | ')}`] : []),
    '',
    body,
    '</chart_data_update>'
  ].join('\n')
}

const isUpdate = (text: string) => text.startsWith('<chart_data_update>')

/** Knowledge entries not given yet; ones already in the conversation are only named. */
function newKnowledge(text: string, given: Set<string>): string {
  const [head, ...entries] = text.split(/\n\n(?=## )/)
  const fresh = entries.filter((e) => !given.has(e))
  const known = entries.filter((e) => given.has(e)).map((e) => e.split('\n', 1)[0].replace(/^## /, ''))
  for (const e of fresh) given.add(e)
  return [head, ...fresh, ...(known.length ? [`[These entries, given earlier in this conversation, apply here too: ${known.join(' | ')}]`] : [])].join('\n\n')
}

/**
 * The conversation exactly as sent: plain role/content messages.
 * `extraContext` (rarely used) is attached to the newest question.
 */
export function buildConversation(
  messages: AiMessage[],
  extraContext = '',
  /** Return the full copy of the chart data separately instead of in a message (Claude Code puts it in its system prompt). */
  detach = false
): { messages: AiMessage[]; shortened: number; context: string } {
  const cut = Math.max(0, detach ? messages.length - KEEP_FULL - 2 : Math.floor((messages.length - KEEP_FULL) / SHORTEN_STEP) * SHORTEN_STEP)
  // The full copy: the newest one among the shortened messages, else the first one.
  const hasCtx = (m: AiMessage) => m.role === 'user' && !!m.context
  let base = -1
  if (!detach) for (let i = 0; i < cut; i++) if (hasCtx(messages[i])) base = i
  if (base < 0) base = messages.findIndex(hasCtx)
  const newest = messages.findLastIndex(hasCtx)
  if (detach && newest > base && !isUpdate(contextUpdate(messages[base].context!, messages[newest].context!))) base = newest
  let current = base >= 0 ? messages[base].context! : ''
  const given = new Set<string>()
  let shortened = 0
  const out = messages.map((m, i): AiMessage => {
    let content = m.content
    if (i < cut) {
      const s = shorten(content, m.role === 'user' ? OLD_QUESTION : OLD_ANSWER)
      if (s !== content) shortened++
      content = s
    }
    if (m.role !== 'user') return { role: m.role, content }
    const parts: string[] = []
    if (m.context) {
      if (i < base || (detach && i > base && i < newest)) parts.push(OLD_CONTEXT_NOTE)
      else if (i === base) parts.push(detach ? DETACHED_NOTE : `<chart_data>\n${m.context}\n</chart_data>`)
      else if (m.context !== current) parts.push(contextUpdate(current, m.context))
      if (i >= base && !detach) current = m.context
    }
    if (m.knowledge && i >= cut) parts.push(newKnowledge(m.knowledge, given))
    if (m.timing && i >= cut) parts.push(`<timing_data>\n${m.timing}\n</timing_data>`)
    if (i === messages.length - 1 && extraContext && !detach) parts.push(`<chart_data>\n${extraContext}\n</chart_data>`)
    parts.push(content)
    return { role: 'user', content: parts.join('\n\n') }
  })
  const context = detach ? [base >= 0 ? messages[base].context! : '', extraContext].filter(Boolean).join('\n\n') : ''
  return { messages: out, shortened, context }
}

/** Chart data most recently sent in this conversation ('' if none). */
export function lastSentContext(messages: AiMessage[]): string {
  for (let i = messages.length - 1; i >= 0; i--) if (messages[i].role === 'user' && messages[i].context) return messages[i].context!
  return ''
}

/** Rough token count (Turkish and English text average ~3.5 characters a token). */
export const estimateTokens = (chars: number) => Math.ceil(chars / 3.5)

const sizeOf = (messages: AiMessage[]) => messages.reduce((n, m) => n + m.content.length + 12, 0)

/** Approximate size of a request in tokens, and how much of it repeats the start of the one before (likely cached). */
export function requestTokens(system: string, messages: AiMessage[]): { tokens: number; repeat: number; shortened: number } {
  const { messages: sent, shortened } = buildConversation(messages)
  let q = messages.length - 2
  while (q >= 0 && messages[q].role !== 'user') q--
  let repeat = 0
  if (q >= 0) {
    const before = buildConversation(messages.slice(0, q + 1)).messages
    const same = before.findIndex((m, i) => m.content !== sent[i].content)
    repeat = estimateTokens(system.length + sizeOf(before.slice(0, same < 0 ? before.length : same)))
  }
  return { tokens: estimateTokens(system.length + sizeOf(sent)), repeat, shortened }
}
