# FOSS lisans raporu

AstroFree **0.8.2** · 23 Aralık 2026 · AstroFree'nin lisansı: **AGPL-3.0-or-later**

Bu rapor, uygulamayla dağıtılan her parçanın lisansını ve kullanılan hizmetlerin koşullarını; dağıtım, kurulum ve kullanım
açısından değerlendirir. Lisans dosyaları ve resmî sayfalar okunarak hazırlandı. Hukuki görüş değildir.

## 1. Sonuç

**Uygulamanın bugünkü hâliyle (ücretsiz, açık kaynak) dağıtılmasını engelleyen bir lisans bulunmadı.** Ticari kullanımı
yasaklayan, SSPL, BUSL ya da yalnız GPL-2.0 lisanslı bir parça yok. Denetimde bulunan iki belge eksiği giderildi; düzeltme
0.7.2 ile dağıtılır. Geriye Microsoft Store için bir zorunlu ayar ve yapay zekâ komut satırı araçlarında bir
belirsizlik kalıyor.

| # | Konu | Önem | Durum |
|---|---|---|---|
| 1 | Saat dilimi verisi OpenStreetMap türevi (ODbL); atfı ve lisans bağlantısı yoktu | Orta | Düzeltildi (0.7.2) |
| 2 | GPL-3.0'ın tam metni pakette yoktu (yalnız kısa bildirimi vardı) | Orta | Düzeltildi (0.7.2) |
| 3 | Store'da kendi lisansımız verilmezse Microsoft'un standart koşulları geçerli olur ve AGPL ile çelişir | **Store'dan önce şart** | Açık |
| 4 | Claude Code, Codex ve Gemini CLI'nin abonelik girişiyle başka bir uygulamadan çalıştırılması | **Belirsiz** | Karar gerekli |
| 5 | swisseph-wasm 0.1.0'ın lisans etiketi hatalı; yazarı 1.0.0'da AGPL olarak düzeltti | Düşük | Güncelleme önerilir |
| 6 | Kapalı kaynak veya kaynağı paylaşılmayan bir türev | Şimdilik yok | Bölüm 6 |

## 2. Uygulamayla dağıtılanlar

"Dağıtım" sütunu, kurulum dosyasının GitHub'da ve mağazalarda verilmesini anlatır.

| Bileşen | Lisans | Dağıtım | Ne istiyor? | Karşılanıyor mu? |
|---|---|---|---|---|
| Swiss Ephemeris 2.10.03 ve veri dosyaları (Astrodienst AG) | AGPL-3.0 **ya da** ücretli lisans | Serbest | Projenin tamamı AGPL veya uyumlu olmalı, kaynak açık olmalı, telif bildirimi korunmalı | Evet |
| swisseph-wasm 0.1.0 | GPL-3.0-or-later (1.0.0'dan beri AGPL-3.0-or-later) | Serbest | Kaynak ve lisansın **tam metni** | Evet (3.2) |
| tz-lookup 6.1.25: kod | CC0-1.0 | Serbest | Yok | Evet |
| tz-lookup 6.1.25: içindeki saat dilimi verisi | **ODbL 1.0** (timezone-boundary-builder / OpenStreetMap) | Serbest | Atıf, ODbL bağlantısı, verinin aynı lisansla sunulması | Evet (3.1) |
| GeoNames şehir verisi | CC BY 4.0 | Serbest | Atıf ve değiştirildiğinin belirtilmesi | Evet |
| Natural Earth haritası | Kamu malı | Serbest | Yok | Evet |
| Public Sans, IBM Plex Mono, Noto Sans Symbols 1 ve 2 | SIL OFL 1.1 | Serbest | Lisans metni; yazı tipi tek başına satılamaz | Evet |
| React, react-dom, scheduler, marked | MIT | Serbest | Lisans metni | Evet |
| DOMPurify 3.5.1 | Apache-2.0 veya MPL-2.0 (Apache seçildi) | Serbest | Lisans metni | Evet |
| electron-updater ve bağımlılıkları | MIT, ISC, BlueOak-1.0.0, Python-2.0 | Serbest | Lisans metni | Evet (`lazy-val` paketinde metin yok, lisansı MIT olarak yazılı) |
| Electron 45 (Chromium, Node.js, V8) | MIT ve Chromium'un listelediği lisanslar | Serbest | Lisans dosyaları | Evet |
| FFmpeg (Electron içinde, ayrı kitaplık) | LGPL-2.1 | Serbest | Lisans metni, değiştirilebilir kitaplık | Evet |

Astroloji sembolleri, simgeler ve logo projede çizilmiştir. Yorum metinleri proje içinde yazılmıştır; depoda başka bir kitap
ya da siteden alındığını gösteren bir kayıt yoktur, ancak özgünlükleri bu raporda ayrıca denetlenmedi.

**Pakete girmeyenler:** TypeScript, Vite, electron-builder, topojson, world-atlas ve diğer geliştirme araçları (MIT, ISC, BSD,
Apache-2.0, MPL-2.0 ve benzeri). `.agents/` altındaki tasarım rehberi MIT lisanslıdır; yalnız kaynak depoda durur.

## 3. Bulgular

### 3.1 Saat dilimi verisi: OpenStreetMap atfı (düzeltildi)

`tz-lookup` koordinattan saat dilimi bulur. Kodu CC0'dır, ama içindeki tablo timezone-boundary-builder verisinden
üretilmiştir. O proje çıktısını **ODbL** ile yayımlar ve verinin neredeyse tamamı OpenStreetMap'ten gelir. Önceki raporda
bu bileşen "yükümlülük yok" diye geçiyordu; bu yanlıştı.

ODbL sıkıştırılmış bir tablonun "türev veritabanı" mı "üretilmiş eser" mi sayılacağını açıkça söylemez. Güvenli yol, daha
sıkı olan ilkine göre davranmaktır.

**Yapılan:** Hakkında ekranına, `THIRD_PARTY_NOTICES.md`, `THIRD_PARTY_LICENSES.txt` ve README'ye OpenStreetMap atfı ile ODbL
bağlantısı eklendi. Tablo, değiştirilmeden kullanılan npm paketinin içinde herkese açıktır; bağlantısı da verildi.

### 3.2 GPL-3.0 tam metni (düzeltildi)

GPL-3.0, programla birlikte lisansın bir kopyasının verilmesini ister. `swisseph-wasm` 0.1.0'ın kendi `LICENSE` dosyası
yalnız kısa bildirimi içerdiği için `THIRD_PARTY_LICENSES.txt` dosyasına da tam metin girmemişti. AGPL-3.0'ın tam metni
`LICENSE` dosyasındadır, ama bu ayrı bir lisanstır.

**Yapılan:** Tam metin `licenses/GPL-3.0.txt` olarak depoya eklendi; `npm run licenses` onu yalnız kısa bildirim taşıyan GPL-3.0
paketlerinin altına kendiliğinden koyar.

### 3.3 Microsoft Store

Microsoft'un geliştirici sözleşmesi (App Developer Agreement 8.11, Nisan 2026) açık kaynak uygulamalara izin verir:

- 4(c): Açık kaynak lisanslara uymak ve kaynak kodu sağlamak yayıncının sorumluluğundadır.
- 4(i): Yayıncı kendi lisansını verebilir. **Vermezse Microsoft'un standart lisans koşulları geçerli olur.**

Standart koşullar kopyalamayı, başkasına vermeyi ve tersine mühendisliği yasaklar. AGPL ise bu hakları tanır ve ek kısıtlama
konmasına izin vermez. Swiss Ephemeris'in hakları Astrodienst'e ait olduğu için bu çelişki kendi iznimizle giderilemez.

**Yapılacak:**
1. Partner Center'daki ek lisans koşulları alanına AGPL-3.0'ı ve bağlantısını yazın:
   `https://github.com/canerkoroglu/astrofree/blob/main/LICENSE`
2. Mağaza açıklamasına kaynak kod bağlantısını ekleyin.
3. Mağazaya yüklenen her sürüm için aynı numaralı bir GitHub etiketi bulunsun.

Store'un ayrıca istediği gizlilik politikası ve yapay zekâ bildirimleri lisans konusu değildir; bu rapora dahil edilmedi.

### 3.4 Yapay zekâ komut satırı araçları

Bu araçlar AstroFree ile dağıtılmaz; kullanıcı kendisi kurar ve giriş yapar. AstroFree yalnız çalıştırır, giriş bilgisini
okumaz veya saklamaz. Yani konu yazılım lisansı değil, **hizmet koşullarıdır**.

| Araç | Koşullar ne diyor? | Değerlendirme |
|---|---|---|
| Claude Code | Üçüncü taraf geliştiricilerin istekleri kullanıcıların Free, Pro, Max veya Ultra planı üzerinden yönlendirmesine izin verilmiyor; ürün geliştirenler API anahtarı kullanmalı. Aynı sayfa, kullanıcının değiştirilmemiş Claude Code'a kendi aboneliğiyle girmesini engellemediğini de belirtiyor. | **Belirsiz.** Kullanıcının kendi kurduğu aracı başka bir uygulamanın çalıştırması açıkça ele alınmıyor. |
| Codex CLI | `codex exec` betiklerden kullanılmak üzere belgelenmiş; otomasyonda API anahtarı öneriliyor. | Düşük risk; üçüncü taraf uygulama açıkça ele alınmıyor. |
| Gemini CLI | Gemini CLI'nin arkasındaki hizmetlere üçüncü taraf yazılımla **doğrudan** erişmek ihlal sayılıyor ve hesap kapatma nedeni olabiliyor. | **Belirsiz.** AstroFree hizmete doğrudan değil, aracın kendisi üzerinden erişiyor. API anahtarı ile kullanım daha güvenli. |

Olası sonuç, bir telif davasından çok kullanıcının hesabının kısıtlanması ya da sağlayıcının özelliğin kaldırılmasını
istemesidir.

**Yapılacak:** Anthropic'e yazıp kullanım biçimini açıkça sorun. Yanıt gelene kadar Store sürümünde bu üç aracı kapatmak en
temkinli seçenektir; API anahtarı ve yerel modeller bu belirsizlikten etkilenmez.

**Marka adları:** Sağlayıcı adlarını düz metinle ve doğru biçimde anmak Claude Code ve OpenAI kurallarına uygundur. Logolarını
kullanmayın, adlarını uygulama adına katmayın, ortaklık izlenimi vermeyin.

### 3.5 swisseph-wasm sürümü

0.1.0'ın lisans dosyasında "ticari kullanım için ücretli lisans gerekir" yazar. Bu, Swiss Ephemeris'in gerçek lisansıyla
uyuşmaz: Astrodienst geliştiriciye AGPL veya ücretli lisans arasında seçim sunar ve AGPL'yi ticari olmayan kullanımla
sınırlamaz. Paketin yazarı bunu 1.0.0'da AGPL-3.0-or-later olarak düzeltti.

**Öneri:** 1.1.0'a geçin. Hesap motoru değişeceği için `test:engine`, `test:tools` ve `test:draw` çalıştırılmalıdır.

## 4. Dağıtım, kurulum ve kullanım

| Kanal | Uygun mu? | Koşul |
|---|---|---|
| GitHub Releases | Evet | Sürümle aynı etikette kaynak kod (var), lisans dosyaları (var) |
| Microsoft Store | Evet | 3.3'teki adımlar zorunlu |
| winget, Scoop, Homebrew | Evet | Aynı kurulum dosyalarını kullanırlar |
| Apple App Store | Değerlendirilmedi | Koşulları ayrıca incelenmeden gönderilmemeli |

- **Kullanım:** Kullanıcılar uygulamayı kişisel veya ticari amaçla kullanabilir; örneğin bir astrolog danışanları için
  kullanabilir. AGPL bunu kısıtlamaz. Çevrimiçi yer aramanın koşulu ayrıdır (Bölüm 5).
- **Bağış:** AGPL ve Open-Meteo koşulları bağış almaya izin verir.
- **Kaynak kod:** Kurulum dosyası sunulduğu sürece kaynağı da erişilebilir kalmalıdır. swisseph-wasm'ın kaynağı başkasının
  deposundadır (`v0.1.0` etiketi); silinme ihtimaline karşı bir kopyasını (fork) tutmak iyi olur.
- **Patent:** Electron'un FFmpeg'i H.264 ve AAC gibi patentli biçimleri çözebilir. AstroFree ses veya video oynatmaz.

## 5. Çevrimiçi hizmetler

| Hizmet | Ne zaman | Koşul |
|---|---|---|
| Open-Meteo yer arama | Çevrimdışı listede olmayan yer arandığında | Yalnız ticari olmayan kullanım. **Abonelik veya reklam** eklenirse ücretsiz kullanım hakkı biter. Günde 10.000 istekten az. Lisans sayfası, verinin gösterildiği yerin yanında bağlantı ister: çevrimiçi sonuçların altında ve Hakkında ekranında var (0.8.0). |
| GitHub API | Güncelleme denetimi | GitHub kullanım koşulları |
| Anthropic, OpenAI, Google, DeepSeek API | Kullanıcı kendi anahtarıyla mesaj gönderdiğinde | Sağlayıcının koşulları ve ücretleri |

## 6. Başa dert açabilecek değişiklikler

Bugün sorun değil, ama şunlardan biri yapılmadan önce yeniden değerlendirin:

- **Kodu kapatmak veya kapalı kaynak bir sürüm çıkarmak.** Swiss Ephemeris için ücretli lisans gerekir (Astrodienst'in
  sayfasında 6 yıl için 700 CHF). swisseph-wasm'ın yazarından da ayrıca izin alınmalı ya da o paket çıkarılmalıdır.
- **Swiss Ephemeris kullanan bir web hizmeti sunmak.** Ücretli ya da ücretsiz olması fark etmez: AGPL seçildiyse
  kullanıcılara kaynak kod sunulmalı, sunulmayacaksa ücretli lisans alınmalıdır. Lisans seçimi hizmet açılmadan yapılmalıdır.
- **Uygulamaya abonelik veya reklam eklemek.** Open-Meteo'nun ücretli planı gerekir ya da çevrimiçi arama kaldırılmalıdır.
- **SSPL, BUSL, "Commons Clause" ekli veya yalnız GPL-2.0 lisanslı bir paket eklemek.** AGPL-3.0 ile uyumsuzdur.

## 7. AstroFree'nin kendi koşulları

`NOTICE.md`, AGPL'nin 7. maddesinin izin verdiği ek koşulları içerir: sorumluluk reddi (7a), atfın korunması (7b), değiştirilmiş
sürümlerin işaretlenmesi (7c) ve ad ile logonun lisansa dahil olmaması (7e). Bunlar yalnız AstroFree'nin kendi kodu için
geçerlidir; Swiss Ephemeris ve diğer parçalara ek koşul getirmez.

## 8. Yöntem ve sınırlar

- `package-lock.json` içindeki bütün paketlerin lisans alanları tarandı; dağıtılan 27 paketin lisans metinleri
  `THIRD_PARTY_LICENSES.txt` ile karşılaştırıldı.
- Swiss Ephemeris telif bildirimi ve sürümü paketteki WASM ve veri dosyalarından okundu.
- Lisans dosyalarının pakete girdiği macOS paketinde (0.2.1) görüldü; yapılandırma o günden beri aynı dosyaları ekliyor.
- **Doğrulanmayanlar:** Windows kurulum dosyasına electron-builder'ın eklediği yardımcılar (NSIS, 7-Zip eklentisi,
  `elevate.exe`) ve Linux AppImage çalıştırıcısının lisansları.

## 9. Bakım

- Bağımlılıklar değişince `npm run licenses` çalıştırın; GitHub denetimi dosya güncel değilse yayını durdurur.
- Yeni pakette yalnız kodun değil, **içindeki verinin** lisansına da bakın (3.1'deki eksik böyle oluştu).
- Hizmet koşulları değişebilir; Store başvurusundan önce Bölüm 3.3 ve 3.4'ü yeniden kontrol edin.

## Kaynaklar

[Swiss Ephemeris](https://www.astro.com/swisseph/swephinfo_e.htm) ·
[fiyat](https://www.astro.com/swisseph/swephprice_e.htm) ·
[swisseph-wasm](https://github.com/prolaxu/swisseph-wasm) ·
[timezone-boundary-builder](https://github.com/evansiroky/timezone-boundary-builder) ·
[ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) ·
[OpenStreetMap atıf rehberi](https://osmfoundation.org/wiki/Licence/Attribution_Guidelines) ·
[GeoNames](https://www.geonames.org/export/) ·
[Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) ·
[Open-Meteo koşulları](https://open-meteo.com/en/terms) ve [lisansı](https://open-meteo.com/en/licence) ·
[Microsoft App Developer Agreement](https://go.microsoft.com/fwlink/?linkid=528905) ·
[Claude Code](https://code.claude.com/docs/en/legal-and-compliance) ·
[Codex](https://learn.chatgpt.com/docs/non-interactive-mode) ·
[Gemini CLI](https://github.com/google-gemini/gemini-cli/blob/main/docs/resources/tos-privacy.md) ·
[OpenAI marka kuralları](https://openai.com/brand/)
