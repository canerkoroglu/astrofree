// Checks how a conversation is sent to the AI: nothing is sent twice, nothing is lost, and each
// request starts with the text of the one before it (so providers can read it from their cache).
//   npm run test:chat
import { registerHooks } from 'node:module'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const src = join(dirname(fileURLToPath(import.meta.url)), '..', 'src')
registerHooks({
  resolve(spec, ctx, next) {
    if (spec === 'electron') return { url: 'data:text/javascript,export const app={getPath:()=>"",getLocale:()=>"tr",isPackaged:false}', shortCircuit: true }
    let base = null
    if (spec.startsWith('@shared/')) base = join(src, 'shared', spec.slice(8))
    else if (spec.startsWith('.') && ctx.parentURL?.startsWith(pathToFileURL(src).href)) base = join(dirname(fileURLToPath(ctx.parentURL)), spec)
    if (base) for (const ext of ['.ts', '.tsx', '/index.ts', '']) if (existsSync(base + ext) && (ext || /\.\w+$/.test(base))) return next(pathToFileURL(base + ext).href, ctx)
    return next(spec, ctx)
  }
})
const { buildConversation, contextUpdate, requestTokens, KEEP_FULL } = await import(pathToFileURL(join(src, 'shared/aiHistory.ts')).href)
const { buildTranscript, claudeSystem } = await import(pathToFileURL(join(src, 'main/ai/cli.ts')).href)
const { isLocalUrl, runApi } = await import(pathToFileURL(join(src, 'main/ai/api.ts')).href)
const { unsafeForCmd } = await import(pathToFileURL(join(src, 'main/ai/proc.ts')).href)

let failed = 0
const check = (name, ok, got = '') => {
  if (!ok) failed++
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${name}${ok ? '' : ` — ${JSON.stringify(got)?.slice(0, 400)}`}`)
}

const chart = (day) =>
  ['# DOĞUM — Test\nYer: İstanbul', '## Gezegenler\n- Güneş 21° Boğa\n- Ay 0° Balık', `## Açılar\n${'- Güneş kare Jüpiter\n'.repeat(20).trim()}`, `# TRANSİTLER — ${day}.1.2027`, `## Transit konumları\n- Ay ${day}° Koç`, '## Transit açıları\n- Satürn kare Mars'].join('\n\n')
const entry = (n) => `## Kayıt ${n} — Genel\n(neden ${n})\nMetin ${n} ${'x'.repeat(200)}`
const kb = (...ns) => ['# BİLGİ BANKASI\nAçıklama', ...ns.map(entry)].join('\n\n')

// A 25-question conversation; time moves every third question, knowledge overlaps.
const log = []
const requests = []
for (let q = 0; q < 25; q++) {
  log.push({ role: 'user', content: `Soru ${q}?`, ...(q % 3 === 0 ? { context: chart(q + 1) } : {}), knowledge: kb(1, 2, 3 + (q % 4)) })
  requests.push([...log])
  log.push({ role: 'assistant', content: `Yanıt ${q}. ${'Uzun bir cümle. '.repeat(120)}` })
}
const built = requests.map((r) => buildConversation(r))
const extendsPrev = built.slice(1).map((b, i) => built[i].messages.every((m, k) => m.content === b.messages[k].content))
check('Sonraki istek öncekinin metniyle başlıyor; yalnız toplu kısaltmada değişiyor', extendsPrev.filter((x) => !x).length <= Math.ceil((log.length - KEEP_FULL) / 6) && extendsPrev.slice(0, 5).every(Boolean), extendsPrev)
check('Harita verisi her istekte bir kez tam gidiyor', built.every((b) => b.messages.filter((m) => m.content.includes('<chart_data>')).length === 1), built.map((b) => b.messages.filter((m) => m.content.includes('<chart_data>')).length))

// Read the request as the AI would: the full copy, then each update.
const parse = (text) => {
  let parent = ''
  return text.split(/\n(?=#{1,2} )/).map((s) => {
    const head = s.split('\n', 1)[0].trim()
    if (head.startsWith('# ')) parent = head.split(' — ')[0]
    return [head.startsWith('# ') ? parent : `${parent}/${head}`, s.trimEnd()]
  })
}
const read = (messages) => {
  let state = new Map()
  for (const { content } of messages) {
    const full = /<chart_data>\n([\s\S]*?)\n<\/chart_data>/.exec(content)
    if (full) state = new Map(parse(full[1]))
    const upd = /<chart_data_update>\n[\s\S]*?\n\n([\s\S]*?)\n<\/chart_data_update>/.exec(content)
    if (upd) for (const [k, s] of parse(upd[1])) state.set(k, s)
  }
  return [...state.values()].sort().join('\n')
}
const newest = (r) => [...r].reverse().find((m) => m.context).context
const want = (c) => parse(c).map(([, s]) => s).sort().join('\n')
check('Güncellemelerle okunan harita, ekrandaki haritanın aynısı', built.every((b, i) => read(b.messages) === want(newest(requests[i]))), [read(built[9].messages), want(newest(requests[9]))])

const asksFor = (r) => r[r.length - 1].knowledge.split(/\n\n(?=## )/).slice(1)
check('Soruyla eşleşen her bilgi kaydı istekte var', built.every((b, i) => asksFor(requests[i]).every((e) => b.messages.some((m) => m.content.includes(e)))))
check('Aynı bilgi kaydı iki kez gitmiyor', built.every((b) => [1, 2, 3, 4, 5, 6].every((n) => b.messages.filter((m) => m.content.includes(entry(n))).length <= 1)))
check(`Son ${KEEP_FULL} mesaj kısaltılmıyor`, built.every((b, i) => requests[i].slice(-KEEP_FULL).every((m, k, a) => b.messages[b.messages.length - a.length + k].content.endsWith(m.content))))

const other = chart(1).replaceAll('Güneş', 'Venüs').replaceAll('Boğa', 'Terazi').replace('Test', 'Başka')
check('Tümüyle başka harita: tam kopya, eskisinin yerine', contextUpdate(chart(1), other).startsWith('<chart_data>\n' + other))
check('Kapatılan katman geçersiz sayılıyor', contextUpdate(chart(1), chart(1).split('\n\n# TRANSİTLER')[0]).includes('No longer valid: # TRANSİTLER — 1.1.2027 | ## Transit konumları | ## Transit açıları'))

// Claude Code: the first full chart data in the (cached) system prompt, the conversation piped in.
const cc = requests.map((r) => {
  const c = buildConversation(r, '', true)
  const req = { id: 'x', provider: 'claude-code', system: 'SYS', context: c.context, messages: c.messages }
  return { sys: claudeSystem(req), stdin: buildTranscript({ ...req, context: '' }, false), msgs: c.messages, context: c.context }
})
check('Claude Code: hiçbir mesaj eksik değil, son soru en sonda', cc.every((x, i) => x.msgs.every((m) => x.stdin.includes(m.content)) && x.stdin.endsWith(`Soru ${i}?`)))
check('Claude Code: zaman değişse de sistem metni aynı, yani önbellekten', cc.every((x) => x.sys === cc[0].sys))
check('Claude Code: güncellemeyle okunan harita, ekrandaki haritanın aynısı', cc.every((x, i) => x.stdin.split('<chart_data_update>').length <= 2 && read([{ content: `<chart_data>\n${x.context}\n</chart_data>` }, ...x.msgs]) === want(newest(requests[i]))))

const t = requestTokens('SYS', requests[4])
check('Boyut göstergesi: tekrar eden kısım toplamdan küçük ve büyük bölümü', t.repeat > t.tokens * 0.6 && t.repeat < t.tokens, t)

// Anthropic: the new question carries the cache mark.
let body
globalThis.fetch = async (_u, init) => ((body = JSON.parse(init.body)), new Response('data: {"type":"message_stop"}\n\n', { status: 200 }))
await runApi({ id: 'x', provider: 'anthropic', system: 'SYS', context: '', messages: built[2].messages }, { model: 'm' }, 'k', () => undefined, new AbortController().signal)
const marked = body.messages.map((m) => Array.isArray(m.content) && !!m.content[0].cache_control)
check('Anthropic: önbellek işareti talimatta ve son soruda', !!body.system[0].cache_control && marked[marked.length - 1] && marked.filter(Boolean).length === 1, marked)

// Plain http (and with it an unencrypted API key) only for this computer and the local network.
const localOk = ['http://localhost:11434/v1', 'http://127.0.0.1:8080', 'http://[::1]:1234', 'http://10.0.0.5', 'http://172.20.1.1', 'http://192.168.1.9:8000', 'http://nas.local', 'http://sunucu:4000', 'http://[fd12:3456::1]']
const notLocal = ['http://localhost.example.com', 'http://10.example.com', 'http://127.0.0.1.example.com', 'http://192.168.1.example.com', 'http://172.32.0.1', 'http://8.8.8.8', 'http://[2001:db8::1]', 'bozuk']
check('Yerel adresler tanınıyor, benzeyen internet adresleri tanınmıyor', localOk.every(isLocalUrl) && !notLocal.some(isLocalUrl), [localOk.filter((u) => !isLocalUrl(u)), notLocal.filter(isLocalUrl)])

// Windows .cmd shims: arguments that cmd.exe could run as a command are refused, normal ones are not.
check('Windows komut satırı: olağan parametreler geçiyor', ![['-m', 'gpt-5', '-c', 'model_reasoning_effort="low"', '-'], ['--tools', '', '--system-prompt-file', 'C:\\Users\\R&D Ekibi\\x.txt']].some(unsafeForCmd))
check('Windows komut satırı: komuta dönüşebilen parametreler reddediliyor', [['a"&calc&"'], ['x="1"', 'b&calc'], ['%PATH%'], ['a\ncalc']].every(unsafeForCmd))

console.log(failed ? `\n${failed} test başarısız` : '\nTüm sohbet testleri geçti')
process.exit(failed ? 1 : 0)
