# ofirma — Ortak Çalışma Kuralları (ChatGPT, Antigravity & OpenCode Ajanları)

Bu klasör mevcut Mekanikya sitesinin tek ana çalışma kopyasıdır.
- Ana proje ve uygulama klasörü: `c:\Users\DELL\Documents\antigravity\ben ol`

Bu proje ana geliştiriciler (**ChatGPT ajanı** ve **Antigravity**) ile OpenCode yardımcı uzman ajanları tarafından ortak geliştirilmektedir. Amaç: Bir ajan çalışmayı bıraktığında diğerinin aynı klasör ve aynı Git çalışma alanı üzerinden güvenli biçimde kaldığı yerden devam edebilmesidir.

### Ajan Rolleri ve Yetki Esasları:
- **Tek Güncel ve Yetkili Kaynak:** GitHub `main` dalı projenin tek güncel ve yetkili kaynak kodudur.
- **ChatGPT:** Ana geliştirici / koordinatör. GitHub üzerinden doğrudan dosya ekleyebilir, düzenleyebilir ve kaldırabilir. ChatGPT'nin bağımsız olarak geliştirme yapmasını engelleyecek gereksiz onay ve yetki kısıtlamaları kaldırılmıştır; ChatGPT'nin yaptığı değişikliklere müdahale edilmez ve eski yerel dosyalarla üzerine yazılmaz.
- **Antigravity:** Ana geliştirici / yerel uygulama / görsel QA. Yerel çalıştırma, tarayıcı/görsel denetimleri, doğrudan dosya işlemleri; her yeni görev öncesinde GitHub `origin/main` ile senkronize olur, tamamlanan ve test edilen görevleri yerel çalışma alanında bekletmeden commit/push eder.
- **OpenCode researcher:** Salt-okunur araştırma uzmanı. Web, ürün kataloğu ve teknik kaynak incelemesi.
- **OpenCode reviewer:** Salt-okunur kod inceleme, git diff ve regresyon denetim uzmanı.
- **OpenCode developer:** Gerektiğinde devreye giren yardımcı geliştirici. Yalnızca açık talimatla kod değişikliği yapar.

Tüm ajanlar aşağıdaki kalıcı kurallara istisnasız uymak zorundadır:

## 1. Göreve Başlama Adımları
Her ajan yeni bir göreve başlamadan önce sırasıyla:
- `AGENTS.md` dosyasını okur.
- `ORTAK-CALISMA.md` dosyasını okur ve güncel bağlamı anlar.
- `git fetch origin` çalıştırarak uzak depo (`origin/main`) güncelliğini kontrol eder.
- Yerel `HEAD` ile `origin/main` arasındaki farkları (`git rev-list --left-right --count HEAD...origin/main` ve `node scripts/check-origin-main.mjs`) inceler.
- `git status --short` çalıştırarak çalışma alanındaki dosya durumunu kontrol eder.
- Gerekliyse ilgili dosyalardaki mevcut `git diff` çıktısını inceler.
- Önceki ajanın commit edilmemiş değişikliklerini kendi çalışması sanmaz; commit edilmemiş çalışmaları kesinlikle korur ve üzerine inşa eder.
- Yerel çalışma kopyası güncel `origin/main` değişikliklerini içermiyorsa eski yerel dosyalarla güncel GitHub içeriklerinin üzerine yazılmaz; önce mevcut yerel değişiklikler yedeklenip `origin/main` ile birleştirilir.

## 2. Tek Fiziksel Klasör Kullanımı
- Tüm ajanlar aynı fiziksel proje klasörünü (`c:\Users\DELL\Documents\antigravity\ben ol`) kullanır.
- Ayrı site kopyası oluşturulmaz.
- Yeni veya paralel bir proje klasörü açılmaz.
- Kullanıcı açıkça talep etmedikçe git worktree, branch veya başka bir kopya üretilmez.

## 3. Commit Edilmemiş Değişiklikleri Koruma
- Başka ajanın yaptığı değişiklikler izinsiz revert edilmez.
- `git checkout`, `git restore`, `git reset`, `clean`, zorlayıcı silme veya geri alma komutları kullanıcı açıkça istemedikçe kesinlikle çalıştırılmaz.
- Bir dosyada önceden mevcut değişiklik varsa önce diff incelenir, önceki işlev bozulmadan ilerlenir.

## 4. Eşzamanlı Çalışma ve Çakışma Önleme
- ChatGPT, GitHub üzerinden bağımsız geliştirme yapar (doğrudan dosya ekleyebilir, düzenleyebilir ve kaldırabilir); bu akışı engelleyecek gereksiz onay veya yetki kısıtlamaları uygulanmaz.
- Antigravity ve yerel ajanlar yeni bir göreve başlamadan önce `ORTAK-CALISMA.md` içindeki durumu ve `origin/main` güncelliğini kontrol eder; ChatGPT'nin GitHub'da yaptığı değişikliklere müdahale etmez ve eski yerel dosyalarla üzerine yazmaz.
- Salt-okunur yardımcı ajanlar (`OpenCode researcher` ve `OpenCode reviewer`), dosya değiştirmedikleri için ana ajanlarla paralel olarak çalışabilir.
- Kod yazabilen yardımcı ajan (`OpenCode developer`), yerel ana ajan (`Antigravity`) ile aynı anda aynı dosya üzerinde eşzamanlı çalıştırılmaz.

## 5. Çalışma Sahipliği ve Durum Bildirimi
- Göreve başlayan ajan `ORTAK-CALISMA.md` içindeki **"AKTİF ÇALIŞMA DURUMU"** bölümüne kendini (ChatGPT, Antigravity veya OpenCode developer), başladığı görevi ve durumunu (`çalışıyor`) yazar.
- Görev bittiğinde bu alanı `beklemede` durumuna getirir ve devir teslim kaydı bırakır.
- Böylece ajanlar birbirinin yarım işini yanlışlıkla ezmez.

## 6. Görev Sonu Devir Teslim Kaydı
Her görev sonunda `ORTAK-CALISMA.md` dosyasının altındaki "Görev teslim kaydı" bölümüne şu başlıkları içeren bir kayıt düşülür:
- **Tarih:**
- **Çalışan ajan:** (ChatGPT, Antigravity veya OpenCode developer)
- **Görev:**
- **Tamamlananlar:**
- **Değiştirilen dosyalar:**
- **Oluşturulan yeni dosyalar:**
- **Doğrulama / build sonucu:**
- **Açık kalan işler:**
- **Yayınlama durumu:** (Yayınlandı / Yayınlanmadı)
- **Commit / push durumu:** (Yapıldı / Yapılmadı)
- **Diğer ajana notlar:**

## 7. Ortak Hafıza Bütünlüğü
- `ORTAK-CALISMA.md` ortak hafıza ve devir teslim kütüğüdür; güncel durum açık ve kısa tutulur.
- Eski kayıtlar sebepsiz yere silinmez.
- Yeni başlayan ajan yalnızca bu dosyayı, `AGENTS.md`'yi ve Git durumunu okuyarak tüm bağlamı kavrayabilmelidir.

## 8. GitHub `main`, Commit, Push ve Otomatik Yayın Kuralları
- **Tek Yetkili Kaynak:** GitHub `main` dalı projenin tek güncel ve yetkili kaynak kodudur.
- **Tamamlanmış İşlerin Akışı:** Tamamlanmış ve test edilmiş görevler yerel çalışma alanında bekletilmez; `origin/main` ile senkronizasyon doğrulandıktan sonra commit ve push işlemleri gerçekleştirilir.
- **ChatGPT Bağımsızlığı:** ChatGPT, GitHub üzerinden doğrudan dosya ekleyebilir, düzenleyebilir ve kaldırabilir; ChatGPT'nin yaptığı değişikliklere müdahale edilmez ve eski yerel dosyalarla üzerine yazılmaz.
- **Otomatik Cloudflare Yayını:** GitHub `main` dalı üzerinden otomatik Cloudflare Workers yayın sistemi (`auto_build_enabled: true`) kullanılmaya devam eder.
- **Doğrulama Şartı:** Tamamlanmamış veya doğrulanmamış değişiklikler canlıya (`main` dalına veya üretim ortamına) gönderilmez.
- **Zorunlu Senkronizasyon ve Veri Kaybını Önleme:**
  - Yerel çalışma kopyası güncel GitHub `origin/main` dalındaki değişiklikleri içermiyorsa push ve deploy kesinlikle engellenir.
  - Push ve deploy öncesinde otomatik sürüm kontrolü (`node scripts/check-origin-main.mjs` / `npm run check:sync`) çalıştırılır; kontrol başarısızsa (`exit 1`) işlem yapılmaz, önce yerel değişiklikler korunarak `origin/main` ile birleştirilir.
  - Manuel `wrangler deploy` yalnızca kullanıcının açıkça onayladığı istisnai durumlarda ve yerel kopya `origin/main` ile tamamen senkronize olduktan sonra yapılır.
  - Yayından sonra ilgili canlı sayfaların açıldığı ve onaylanan değişikliklerin göründüğü kontrol edilir; sonuç ortak çalışma kaydına yazılır.

## 9. Yerel Build ve Geliştirme Sunucuları
- Yerel build (`vinext build`) ve dev sunucusu (`vinext dev`) gerektiğinde doğrulamak için kullanılabilir.
- Doğrulama bittikten sonra gereksiz çalışan geliştirme sunucuları kapatılır (arka planda port açık bırakılmaz).
- `output/`, `tsconfig.tsbuildinfo` ve benzeri derleme artıkları/geçici dosyalar gerçek proje kaynaklarıyla karıştırılmaz; kullanıcı istemedikçe zorla silinmez.

## 10. Araştırma ve Üçüncü Taraf Referanslar
- Ürün düzenlerine eklenecek örnek görseller yalnızca doğrulanmış üretici/ürün sayfalarından (örn. MISUMI) alınır; yapay zekayla üretilmiş görsel veya alakasız ürünler (küçük plastik kutu, pano vb.) eklenmez.
- Kaynakta doğrulanmayan model, yük kapasitesi veya sertifika kesin bilgi olarak sunulmaz. Referans ürün ofirma üretimi gibi tanıtılmaz.
- Görsel üzerindeki orijinal üretici filigranları kaldırılmaz.
- Üçüncü taraf görsellerin yerel geliştirme/referans amaçlı kullanımı ile halka açık yayındaki kullanımı ayrılmalıdır; yayınlama öncesinde telif/lisans uygunluğu ayrıca kontrol edilmelidir.

## 11. Güvenlik ve Dış İletişim Sınırları
- `.env*`, kimlik bilgileri, `.git` ayarları ve `.openai/hosting.json` dosyaları okunmaz, değiştirilmez ve dış hizmetlere aktarılmaz.
- Üst proje içindeki `sources/` salt okunur referanstır; çalışma `site/uygulama` klasörüyle sınırlıdır.
- Kullanıcıya bildirmeden dışarı mesaj gönderilmez, harcama/ödeme yapılmaz ve yetkisiz paket/araç kurulmaz.

## 12. OpenCode Yardımcı Ajanları ve Model Kuralları
- **Ajan Tanımları:** OpenCode yardımcı uzman ajanları `.opencode/agents/` klasörü altında Markdown dosyaları (`researcher.md`, `reviewer.md`, `developer.md`) olarak tanımlanmıştır.
- **Çalıştırma Modu (`mode: all`):** OpenCode 1.18.31 CLI üzerinden hem doğrudan `opencode run --agent <isim>` komutuyla çağrılabilmeleri hem de TUI/alt-ajan olarak kullanılabilmeleri için ajan başlıklarında `mode: all` tanımlıdır (`mode: subagent` doğrudan CLI çağrılarını engeller).
- **Aktif Modeller:** Şu anda üç yardımcı ajan da yerel `ollama/qwen2.5-coder:7b` modeline ayarlıdır ve yerel GPU hızlandırmasıyla çalışmaktadır.
- **OpenCode Developer Başlama Kuralları:**
  - `OpenCode developer` bir göreve başlamadan önce sırasıyla `AGENTS.md`, `ORTAK-CALISMA.md` ve `git status --short` çıktısını mutlaka inceler.
  - Mevcut commit edilmemiş değişiklikleri kesinlikle korur ve üzerine inşa eder.
  - `git reset`, `git restore`, `git checkout` veya zorlayıcı silme komutlarını asla çalıştırmaz.
  - Kullanıcı açıkça talep etmedikçe `git commit`, `git push`, deploy veya yayınlama yapmaz.
- **Bulut Model ve Fallback Kısıtı:**
  - OpenCode'un otomatik bulut -> Ollama fallback mekanizması **yoktur**.
  - Bu nedenle aktif aboneliği/bağlantısı doğrulanmamış hiçbir bulut model adı (`github-copilot/*`, `openai/*`, `anthropic/*` vb.) ajan yapılandırma dosyalarına doğrudan yazılmamalıdır; aksi halde oturumlar hata vererek çalışmayı durdurur.

---
*Bu dosya işletim sistemi erişim engeli değil, tüm ajanların uyumla çalışmasını sağlayan bağlayıcı çalışma yönergesidir.*
