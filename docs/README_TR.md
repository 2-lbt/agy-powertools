<div align="center">
  <img src="../assets/logo.svg" width="72" height="72" alt="Agy Powertools Logo" />
  <h1>Agy Powertools</h1>
  <p><strong>Antigravity 2.0 için yerel geliştirme eklentisi</strong></p>
  <p>13 arayüz dili, bağlam ve kullanım istatistikleri, çoklu hesap geçişi, kota tahmini, TUN'suz proxy, çoklu cihaz eşitlemesi, SSH ve WSL2 desteği, üçüncü taraf model alt ajanları</p>
  <!-- plugin-badges:start -->
  <p>
    <a href="https://github.com/WhiteBr1ck/agy-powertools/releases"><img src="https://img.shields.io/github/v/release/WhiteBr1ck/agy-powertools?label=Release&color=2563eb" height="20" alt="Release" /></a>
    <a href="https://github.com/WhiteBr1ck/agy-powertools/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/WhiteBr1ck/agy-powertools/ci.yml?label=CI" height="20" alt="CI" /></a>
    <a href="../LICENSE"><img src="https://img.shields.io/github/license/WhiteBr1ck/agy-powertools?label=License&color=16a34a" height="20" alt="MIT License" /></a>
    <img src="https://img.shields.io/badge/Antigravity-2.33--2.38%2B-0f172a" height="20" alt="Antigravity 2.33-2.38+" />
    <img src="https://img.shields.io/badge/Node.js-%3E%3D22.13-339933" height="20" alt="Node.js >= 22.13" />
    <img src="https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux%20%7C%20WSL2-475569" height="20" alt="Platform" />
  </p>
  <!-- plugin-badges:end -->
  <p><a href="../README.md">简体中文</a> | <a href="README_ZH_TW.md">繁體中文</a> | <a href="../README_EN.md">English</a> | <a href="README_FR.md">Français</a> | <a href="README_JA.md">日本語</a> | <a href="README_KO.md">한국어</a> | <a href="README_DE.md">Deutsch</a> | <a href="README_ES.md">Español</a> | <a href="README_RU.md">Русский</a> | <a href="README_VI.md">Tiếng Việt</a> | <a href="README_PT_BR.md">Português (BR)</a> | <strong>Türkçe</strong> | <a href="README_TH.md">ไทย</a></p>
  <p>
    <a href="#ekran-görüntüleri">Ekran Görüntüleri</a> |
    <a href="#özellikler">Özellikler</a> |
    <a href="#kararlı-ve-beta">Kararlı ve Beta</a> |
    <a href="#kurulum">Kurulum</a> |
    <a href="#yapılandırma">Yapılandırma</a> |
    <a href="#sürüm-notları">Sürüm Notları</a>
  </p>
</div>

<p align="center">
  <img src="./images/hero-workspace.png" alt="Agy Powertools çalışma alanı" width="100%" />
</p>

> Yerel hata ayıklama arayüzü üzerinden Antigravity 2.0'a bağlanır ve yerel oturum veritabanları ile günlüklerini salt okunur kipte okur. İstemci kurulum dosyalarını değiştirmez ve harici web sayfaları açmaz.

---

## Ekran Görüntüleri

<table>
  <tr>
    <th width="50%">Yazım Kutusu Göstergeleri, Çift Halkalı Kota ve Git Çubuğu</th>
    <th width="50%">Genel Bakış İlerlemesi, Kota ve Alt Ajanlar</th>
  </tr>
  <tr>
    <td>
      <img src="./images/card-composer.png" alt="Yazım kutusu bağlam, hız, kota açılır panelleri ve Git çubuğu" width="100%" />
      <p>Yazım kutusunun yanında bağlam dökümünü, son hız ile önbellek isabeti çift eğrilerini ve 5 saatlik ile haftalık kotaları (Beta'da 7 günlük tempo işaretçisiyle) inceleyin; giriş alanının üstünde isteğe bağlı Git dal tepsisi (Beta) yer alır.</p>
    </td>
    <td>
      <img src="./images/card-overview-panel.png" alt="Genel Bakış görev ilerlemesi, kota ve alt ajanlar" width="100%" />
      <p>Sağdaki Genel Bakış panelinde canlı adım ilerleme çubuklarını, görev kontrol listelerini, araç çağrı sayılarını, etkin hesap kotalarını ve bağlı alt ajanları dar pencere sabitlemesiyle gösterir.</p>
    </td>
  </tr>
  <tr>
    <th>Kullanım Özeti (Açık Tema)</th>
    <th>Kullanım Özeti (Koyu Tema)</th>
  </tr>
  <tr>
    <td>
      <img src="./images/card-dashboard-light.png" alt="Açık temada kullanım özeti" width="100%" />
      <p>Mevcut haftalık kota döngüsü için istekleri, tokenları, önbellek isabet oranını, tahmini maliyeti, etkinlik ısı haritasını ve model sağlığını hesap ve kaynak filtreleriyle özetler.</p>
    </td>
    <td>
      <img src="./images/card-dashboard-dark.png" alt="Koyu temada kullanım özeti" width="100%" />
      <p>İstemcinin açık ve koyu temalarını otomatik olarak izler; modeller arasında token payını, maliyet payını, önbellek isabet oranını ve ilk token süresini karşılaştırır.</p>
    </td>
  </tr>
  <tr>
    <th>İstek Olayları ve Kaynak Filtreleri</th>
    <th>Çoklu Hesap Geçişi, Geri Sayımlar ve Tüketim Eğrileri (Varsayılan kapalı)</th>
  </tr>
  <tr>
    <td>
      <img src="./images/card-requests.png" alt="İstek olayları ve kaynak filtreleri" width="100%" />
      <p>Tekil istekleri hesaba, kaynağa, modele, sohbete ve sonuca göre filtreleyin; kısa aralıklı önbellek düşüşlerini, sıkıştırmaları ve gerçek yanıt modeli yönlendirmesini (Beta) işaretleyin.</p>
    </td>
    <td>
      <img src="./images/card-accounts.png" alt="Çoklu hesap geçişi ve kota tüketim eğrileri" width="100%" />
      <p>İşletim sistemi anahtarlıkları aracılığıyla birden fazla Google hesabını yerelde saklayın ve değiştirin; 5 saatlik ve haftalık kotaları, sıfırlama geri sayımlarını ve yerel tüketim eğrilerini (Beta) görün.</p>
    </td>
  </tr>
  <tr>
    <th>Kategorize Ayarlar, 13 Dil ve Özel Temalar</th>
    <th>Hesap Seçenekleri, TUN'suz Proxy ve Güncelleme Denetimleri</th>
  </tr>
  <tr>
    <td>
      <img src="./images/card-settings.png" alt="Kategorize ayarlar ve özel CSS temaları" width="100%" />
      <p>Sekmeler arası aramalı altı kategori sekmesi, 13 arayüz dili, yerel yazı tipleri ve kalınlıklar, kompakt düzen, kullanıcı balonu renklendirmesi ve çoklu tema özel CSS yönetimi sunar.</p>
    </td>
    <td>
      <img src="./images/card-proxy.png" alt="Hesap anahtarları ve TUN'suz proxy ayarları" width="100%" />
      <p>Sistem genelinde TUN gerektirmeden Antigravity trafiğini HTTP veya SOCKS5 proxy üzerinden yönlendirir; yerel proxy otomatik algılama, bağlantı testi ve Windows doğrudan başlatma kısayolları içerir.</p>
    </td>
  </tr>
  <tr>
    <th>Gelişmiş Yapay Zeka ve Harici Alt Ajanlar (Beta, varsayılan kapalı)</th>
    <th>Çoklu Cihaz Eşitlemesi, WebDAV ve Güncelleme Kanalları</th>
  </tr>
  <tr>
    <td>
      <img src="./images/card-ai-assist.png" alt="Gelişmiş yapay zeka özellikleri ve çok sütunlu model seçici" width="100%" />
      <p>Düşünme çevirisi, otomatik başlık çevirisi, yazım kutusu niyet tahmini, istem geliştirme ve yerel Codex, Claude Code CLI veya özel modellerle çalışan MCP tabanlı alt ajanlar içerir.</p>
    </td>
    <td>
      <img src="./images/card-channels.png" alt="Sistem eşitlemesi ve güncelleme kanalı seçimi" width="100%" />
      <p>Paylaşılan klasör veya SSH üzerinden cihazlar arası kullanımı toplar, gizli olmayan ayarları WebDAV ile eşitler (Beta) ve Hakkında bölümünden Kararlı ile Beta kanalları arasında geçiş yapar.</p>
    </td>
  </tr>
</table>

---

## Özellikler

- **13 arayüz dili**: Sohbet metinlerini veya kod bloklarını değiştirmeden menülerde, iletişim kutularında, ayarlarda ve Swarm panellerinde Basitleştirilmiş ve Geleneksel Çince, İngilizce, Fransızca, Japonca, Korece, Almanca, İspanyolca, Rusça, Vietnamca, Brezilya Portekizcesi, Türkçe ve Tayca desteği sunar; `custom-i18n.json` dosyasını canlı yeniden yükler.
- **Bağlam, hız ve kota göstergeleri**: Yazım kutusunun yanında bağlam kategori dökümünü, önbellek yeniden kullanımını ve sıkıştırma sayılarını gösterir; verim ve önbellek isabeti çift eğrileri, ilk token süresi ile isteğe bağlı eş merkezli `5s + Haftalık` kota halkaları ve çevre halesi sunar.
- **Yerel kullanım panosu ve çoklu cihaz eşitlemesi**: Masaüstü ve `agy` CLI kullanımını birleştiren `Powertools` kenar çubuğu sayfasını (ve isteğe bağlı başlık çubuğu hızlı açılır penceresini) ekler; canlı döviz kurlarıyla 16 para birimi ve paylaşılan klasör veya SSH üzerinden cihazlar arası isteğe bağlı birleştirme sunar (sohbet gövdeleri asla eşitlenmez).
- **Düzen, tam metin arama ve Genel Bakış**: Kompakt aralıklar, kullanıcı mesaj balonu renklendirmesi, yerel yazı tipi denetimleri ve özel CSS sağlar; yerel aramayı mesaj gövdeleri, kod blokları ve terminal komutlarına genişletir; Genel Bakış'ta görev ilerlemesini, alt ajan durumunu ve kotaları, arka plan sohbetleri bittiğinde ise görev çubuğu okunmamış sayacını gösterir.
- **Oturum eylemleri ve giriş yardımcıları**: Herhangi bir yanıttan yeni sohbet çatallayın, gönderilen mesajları yerinde düzenleyin, sohbetleri Markdown olarak dışa aktarın, **Birlikte aç >** ile dosyaları harici düzenleyicilerde satıra atlayarak açın, klasör sürükleyerek proje oluşturun, 20 MB üzerindeki yerel dosyaları yerel referanslara çevirin ve isteğe bağlı olarak uzun yapıştırılan metinleri `.txt` ekine dönüştürün.
- **Çoklu hesap geçişi ve TUN'suz proxy (varsayılan kapalı)**: Windows Credential Manager, macOS Keychain veya Linux Secret Service üzerinden birden fazla Google hesabını yalıtır; kota bittiğinde isteğe bağlı otomatik geçiş ve yalnızca Gemini çift pencere görünümü sunar; yerel proxy algılama, bağlantı denetimi ve HTTP/1.1 zorlama ile Antigravity'yi HTTP veya SOCKS5 üzerinden yönlendirir.
- **SSH uzak ve WSL2 desteği**: Sunucuya hiçbir şey kurmadan masaüstü SSH pencerelerinde uzak oturumları ve kullanım telemetrisini okur; Windows + WSL2 sistemler arası köprüleme, kimlik bilgisi yalıtımı ve yeniden başlatmaları yönetir.
- **Deneysel yapay zeka özellikleri (varsayılan kapalı)**: Düşünme çevirisi (yerleşik giriş gerektirmeyen motor veya özel yapay zeka modeli), otomatik yeni sohbet başlığı çevirisi, satır içi `Tab` niyet tahmini, 4 protokollü özel sağlayıcılar (OpenAI, OpenAI Responses, Anthropic, Gemini) ve yerel Codex ya da özel modellerle çalışan MCP harici alt ajanları sunar.

---

## Kararlı ve Beta

Powertools, aynı yerel ayarları ve kullanım verilerini paylaşan **Kararlı** ve **Beta** olmak üzere iki sürüm kanalı sürdürür.

| Öğe | Kararlı | Beta |
| --- | --- | --- |
| Sürüm hattı | `v2.19.x` | `v2.20.0-beta.x` |
| Varsayılan kanal | Yeni kurulumda etkindir | Ayarlar üzerinden isteğe bağlı etkinleştirilir |
| Sürüm sıklığı | Daha dengeli; doğrulanmış düzeltmelere ve istemci uyumluluğuna odaklıdır | Daha sık; yeni özellikleri olgunlaşırken kullanıma sunar |
| Önerilen kullanım | Öngörülebilir davranışın önemli olduğu günlük çalışmalar | Yaklaşan özellikleri denemek ve geri bildirim paylaşmak |

### Kanal nasıl değiştirilir

1. **Powertools -> Ayarlar** sayfasını açın ve herhangi bir ayar sekmesinin (örneğin **Sistem** veya **Hesaplar ve Proxy**) altındaki **Hakkında** bölümüne kaydırın.
2. **Güncelleme kanalı** seçeneğini **Beta** veya **Kararlı** olarak değiştirin, ardından yüklemek için **Güncellemeleri denetle** düğmesine tıklayın.
3. Beta'dan Kararlı kanala dönmek **zorunlu sürüm düşürme yapmaz**. Daha yeni bir Kararlı sürüm yayınlanana kadar eklenti mevcut derlemede kalır. Kanal değişikliği ayarları, kayıtlı hesapları ve yerel kullanım geçmişini korur.

### Şu anda yalnızca v2.20 Beta'ya özgü özellikler

Aşağıdaki özellikler şu anda `v2.20.0-beta.x` sürümünde mevcuttur ve doğrulama sonrasında Kararlı kanala aktarılacaktır:

- **Çalışma alanı ve çevrimdışı önizlemeler**: Yazım kutusu Git durumu ve dal değiştirici çubuğu (çalışma alanı klasörünü açma, yerel dalları arama ve değiştirme, worktree dizinlerini inceleme, varsayılan kapalı); `.xlsx`, `.csv`, `.tsv` ve `.docx` için çevrimdışı Office önizlemesi (varsayılan kapalı); yerleşik tarayıcıda yerel HTML önizlemesi (varsayılan kapalı).
- **Yapay zeka yardımcıları ve harici alt ajanlar**: Harici alt ajanlar için yerel **Claude Code CLI** arka ucu; birleşik çok sütunlu sağlayıcı, model ve akıl yürütme düzeyi seçicisi; yazım kutusu istem geliştirici (varsayılan `Alt+Shift+E`, özel kısayol kaydı ve tek tıkla geri yükleme ile, varsayılan kapalı); ayrı çeviri hedef dili ve özel kenar çubuğu başlık çevirisi istemi.
- **Kota planlaması ve ek kaynaklar**: Yerel 7 günlük haftalık kota tempo çizgisi ve günlük bütçe rehberi; çevrimdışı kota anlık görüntüleri, hesap notları ve tıklayarak açılan tüketim eğrileri; yapılandırılabilir ek kullanım kaynakları (`agy` CLI birleştirme anahtarı, yerel T3 Code Antigravity ACP oturumlarını dahil etme ve isteğe bağlı güvenlik ön denetimi modellerini ekleme); istatistikler ve istek olayları genelinde gerçek yanıt modeli ve yönlendirme varyantı gözlemi.
- **Temalar, eşitleme ve arayüz seçenekleri**: Çoklu tema özel CSS yöneticisi (`pixel-mascots` dahil 4 yerleşik ön ayar, tema başına `.css` dosyaları ve ön ayar sıfırlama); gizli olmayan ayarlar, CSS temaları, özel sözlükler ve hesap notları için WebDAV eşitlemesi; macOS animasyon kare hızı üst sınırı (15 ile 60 FPS arası); kenar çubuğu oluşturma tarihi ön ekleri, ana düşünme bloklarını otomatik genişletme, MCP araç kartlarını otomatik daraltma; yerel algılamalı seçilmiş tamamlayıcı uzantılar dizini.

---

## Küçük Ama Havalı Özellikler

<p align="center">
  <img src="./images/card-border-beam.webp" alt="Çalışan yazım kutusu kenar ışını önizlemesi" width="100%" />
</p>

<p align="center">
  <img src="./images/card-sidebar-beam.webp" alt="Kenar çubuğu çalışan sohbet kenar ışını önizlemesi" width="100%" />
</p>

<p align="center">
  <img src="./images/card-progress-orb.webp" alt="3D görev ilerlemesi parçacık küresi önizlemesi" width="100%" />
</p>

- **Çalışan yazım kutusu kenar ışını (varsayılan kapalı)**: Ajan çalışırken yazım kutusunun çevresinde hafif bir WebGL gölgelendirici çalıştırır ve boşa geçince işlemeyi durdurur; 6 renk paleti ve `0.25x - 2.0x` hız ayarı sunar.
- **Kenar çubuğu çalışan kenar ışını (varsayılan kapalı)**: Kenar çubuğundaki etkin sohbetleri **Alt tarama**, **İç nabız** veya **Dış nabız** stilleriyle vurgular, onay beklerken kehribar rengine döner.
- **3D görev ilerlemesi küresi (ayrıca kapatılabilir)**: Sağdaki Genel Bakış Görev ilerlemesi kartında 5 canlı durum (Çözülüyor, Aranıyor, Çalışıyor, Oluşturuluyor ve Bağlanıyor) arasında şekil değiştiren bir 3D parçacık küresi çizer ve pencere odaksız veya gizliyken otomatik olarak duraklatılır; yalnızca kontrol listesi ile nokta çubuğunu tutmak için **Ayarlar -> İstatistik ve Sohbet** altından bağımsız olarak kapatılabilir.

---

## Kurulum

> Gereksinimler: Antigravity kurulmuş ve en az bir kez başlatılmış olmalıdır. Yerel Node.js `>= 22.13` kullanır veya Antigravity ile gelen `agy-node` sürümüne geçer. `npm install` ya da yönetici yetkisi gerekmez.

### Seçenek 1: Bir Ajana Kurdurma (Önerilen)

Antigravity'ye veya başka bir yerel kodlama ajanına şu istemi gönderin:

> Lütfen https://github.com/WhiteBr1ck/agy-powertools adresinden Agy Powertools'u kur. Önce README_EN.md ve docs/INSTALL_AGENT.md dosyalarını oku, ardından yerel Node.js veya Antigravity'nin yerleşik çalışma zamanını kullanarak projenin birleşik yükleyicisini çalıştır. Diğer tüm eklentileri, hesap ayarlarını ve sohbet geçmişini koru ve çalışan istemciyi zorla kapatma. Kurulum sonrasında sürümü doğrula ve istemciyi yeniden başlatmak gerekirse bana hatırlat.

Ayrıntılar için [Ajan kurulum rehberi](INSTALL_AGENT.md) belgesine bakın.

### Seçenek 2: Komut Satırı

[Releases](https://github.com/WhiteBr1ck/agy-powertools/releases) sayfasından en son ZIP paketini indirip çıkarın (veya bu depoyu klonlayın), ardından şu komutu çalıştırın:

```powershell
# Windows (PowerShell)
powershell -NoProfile -ExecutionPolicy Bypass -File .\install.ps1
```

```sh
# macOS / Linux / WSL2
sh ./install.sh
```

Yeniden kurulum kayıtlı ayarları korur ve Antigravity'yi zorla kapatmaz. Görevinizi bitirdikten sonra Antigravity'yi yeniden başlatın; sol kenar çubuğunda **Powertools** görünecektir. macOS'ta özgün uygulamayı açmak gerektiğinde hata ayıklama bayrağıyla bir kez otomatik yeniden başlatma yapar veya Ayarlar'dan `~/Applications/Antigravity (Powertools).app` konumunda doğrudan başlatma uygulaması oluşturabilirsiniz (Dock'a sabitlenirse macOS paket kimliği eşleşmesi nedeniyle özgün imzalı uygulama ayrı bir Dock simgesi olarak açılır; başlatıcıyı istediğiniz zaman **Ayarlar -> Sistem** bölümünden veya Çöp Sepeti'ne taşıyarak kaldırabilirsiniz).

### Güncelleme ve Kaldırma

- **Uygulama içi güncellemeler**: **Powertools -> Ayarlar -> Hakkında -> Güncellemeleri denetle** yolunu açın ve **Güncellemeyi yükle** seçeneğine tıklayın. Paketler SHA-256 ile doğrulanır ve başlatma başarısız olursa otomatik olarak geri alınır.
- **Kaldırma**: `powershell -NoProfile -ExecutionPolicy Bypass -File .\uninstall.ps1` (Windows) veya `sh ./uninstall.sh` (macOS / Linux / WSL2) komutunu çalıştırın. Tercihleri korumak için `--keep-settings` ekleyin. Yerel sohbet geçmişi, hesaplar ve diğer eklentiler etkilenmez.

---

## Yapılandırma

Tüm seçenekler **Powertools -> Ayarlar** altındaki 6 kategorili sekmede canlı olarak uygulanır; sekmeler arası arama, bölüm bazında sıfırlama, JSON dışa/içe aktarma ve tam sıfırlama desteklenir.

<details>
<summary><strong>Tüm ayarları, ortam değişkenlerini ve yolları genişlet</strong></summary>

### Genel

| Ayar | Varsayılan | Açıklama |
| --- | --- | --- |
| Powertools'u etkinleştir | Açık | Ana anahtar; kayıtlı ayarları koruyarak arayüz geliştirmelerini duraklatır |
| Dil | Sistem dili | 13 arayüz dili arasından seçim yapın |
| Yerel yazı tipi ve kalınlık | İstemci varsayılanı | Yerel yazı tiplerini arayın ve arayüz/kod yazı tipi ile kalınlığını ayarlayın (terminal varsayılanını korur) |
| Kompakt düzen | Açık | İstemci yazı tipi boyutunu korurken satır yüksekliğini, blok boşluklarını ve araç satırlarını daraltır |
| Kullanıcı mesaj balonlarını renklendir | Kapalı | Ön ayarlar, özel renk ve yoğunlukla kullanıcı mesajlarına arka plan tonu ve kenarlık ekler |
| Özel CSS | Kapalı | Canlı yeniden yüklenen yerel `custom.css`; Beta 4 yerleşik ön ayarlı çoklu tema yöneticisi ekler |
| Başlık çubuğu hızlı genel bakış | Kapalı | Etkin sohbetin üzerinde Powertools açılır penceresini açan sağ üst tetikleyici ekler |

### Animasyon ve Kenar Çubuğu

| Ayar | Varsayılan | Açıklama |
| --- | --- | --- |
| Animasyon kare hızı (Beta) | Ekrana uydur | macOS'ta durum göstergeleri ve 3D küre işlemesini 15, 24, 30, 45 veya 60 FPS ile sınırlar |
| Çalışan yazım kutusu kenar ışını | Kapalı | Çalışırken 6 palet ve hız kaydırıcısıyla hareketli kenar ışını |
| Yazım kutusu kota halesi | Kapalı | Pencere ve ton seçenekleriyle yazım kutusu kenarı boyunca kalan kotayı çizer |
| Kenar çubuğu çalışan kenar ışını | Kapalı | Kenar çubuğundaki etkin sohbetlerde tarama veya nabız kenarlığı (onay beklerken kehribar) |
| Kenar çubuğu başlıklarında oluşturma tarihini göster (Beta) | Kapalı | Kayıtlı başlıkları değiştirmeden soluk `MM-DD` oluşturma tarihi ön eki ekler |
| Kenar çubuğu çalışan sohbetler grubu | Kapalı | Etkin sohbetleri, alt ajanları ve onay öğelerini kenar çubuğunun üstüne sabitler |
| Proje başına sohbet sayısı | `Varsayılan (6)` | Proje başına görünen sohbetleri ayarlar (`Varsayılan (6)`, `1-10` veya `Tümünü göster`) |
| Görev çubuğu okunmamış rozeti | Açık | Arka plan sohbetleri bittiğinde pencere başlığında `(N)` okunmamış sayacı gösterir |
| Kalıcı taslak / Genel Bakış'ı açık tut | Açık | Tur gezinmesini görünür tutar ve sohbetler arasında Genel Bakış panel durumunu korur |
| Dar pencerelerde Genel Bakış'ı sabitle | Kapalı | Dar pencerelerde Genel Bakış'ı sabit tutar (Genel Bakış iğnesiyle de değiştirilebilir) |
| Yazım kutusu worktree ve dal çubuğu (Beta) | Kapalı | Yazım kutusunun üstünde çalışma alanı yolunu ve aranabilir yerel Git dal seçicisini gösterir |

### İstatistik ve Sohbet

| Ayar | Varsayılan | Açıklama |
| --- | --- | --- |
| Harici kullanım kaynaklarını birleştir | CLI açık / diğerleri kapalı | `agy` CLI kullanımını birleştirir; Beta bağımsız CLI anahtarı, yerel T3 Code ACP ve güvenlik ön denetimi modelleri ekler |
| Maliyet temeli / Token birimi / Para birimi | Standart / `K/M/B` / `USD` | Standart/promosyon tarifeleri, kompakt/Çince birimler ve canlı kurlu 16 para birimi seçin |
| Bağlam halkası / Hız ve istatistikler | Açık | Anlamsal, soluk veya yalnızca simge stilleriyle bağlam dökümü ve hız göstergesi |
| Yazım kutusu kota göstergesi | Kapalı | Bağlam halkasının yanında `Otomatik`, `5s`, `Haftalık` veya eş merkezli `5s + Haftalık` kota gösterir |
| Görev ilerlemesi / Genel Bakış kotası | Açık / Kapalı | 3D küre (ayrıca kapatılabilir), 20 noktalı ilerleme çubuğu, adım listesi ve hesap/Codex kotaları |
| Alt ajan istatistikleri / Tur süresi / Alt bilgi | Açık / Açık / Kapalı | Alt ajan başına kullanım, tur süresi başlıkları (araçlar için tıklayın) ve yanıt alt bilgi istatistikleri |
| Aşama güncellemeleri / Paralel arama ve okuma | Kapalı / Kapalı | Tamamlandığında daralan kısa ilerleme güncellemeleri; dosya okumalarını toplulaştırmak için isteğe bağlı yönlendirme |
| Düşünme bloklarını otomatik genişlet (Beta) | Kapalı | Elle daraltmaya saygı göstererek ana sohbet düşünme bloklarını genişletilmiş tutar |
| MCP araç kartlarını otomatik daralt (Beta) | Kapalı | Etkin, bekleyen veya hatalı kartları gizlemeden biten (veya varsayılan) MCP araç kartlarını daraltır |
| Yerel seçicide tam metin arama | Açık | Yerel arama içinde mesaj gövdelerini, kod bloklarını ve terminal komutlarını arar |
| Dallandırma / Düzenleme / Dışa aktarma / Dosya menüsü | Açık | Oturum çatallama, yerinde düzenleme, Markdown dışa aktarma, **Birlikte aç >** ve yapıştırılan `ssh` ayrıştırma |
| Uzun yapıştırılan metni otomatik ekle | Kapalı | Eşik üzerindeki düz metni (`1K-8K` karakter) özel `.txt` eklerine dönüştürür |
| Office önizlemesi (Beta) | Kapalı | Arama, sayfalar ve ana hat içeren çevrimdışı `.xlsx`, `.csv`, `.tsv` ve `.docx` önizlemesi |
| Yerel HTML önizlemesi (Beta) | Kapalı | Rastgele loopback belirteciyle yerel `.html` / `.htm` dosyalarını yerleşik tarayıcıda açar |
| Klasörleri kenar çubuğuna bırak | Açık | Proje oluşturmak veya açmak için yerel klasörleri kenar çubuğuna sürükleyin |

### Hesaplar ve Proxy

| Ayar | Varsayılan | Açıklama |
| --- | --- | --- |
| Çoklu hesap geçişini etkinleştir | Kapalı | Risk bildirimiyle isteğe bağlı etkinleştirme; kenar çubuğu seçicisi, Claude/GPT kotasını gizleme seçeneği ve otomatik geçiş |
| Uygulama proxy'si (TUN'suz) | Kapalı | Otomatik algılama, bağlantı denetimi, HTTP/1.1 zorlama ve doğrudan kısayol içeren HTTP / SOCKS5 / HTTPS proxy |

### Sistem

| Ayar | Varsayılan | Açıklama |
| --- | --- | --- |
| macOS otomatik yeniden başlatma / Doğrudan başlatma uygulaması | Açık / İsteğe bağlı | Soğuk başlangıçta hata ayıklama bayrağıyla bir kez otomatik yeniden başlatır veya `~/Applications` başlatıcısı oluşturur |
| Bağlam hedefi (Deneysel) | `Varsayılan` | `Varsayılan`, `256K`, `500K` veya `1M` seçin (`Varsayılan` istemci davranışını değiştirmez) |
| Çoklu cihaz kullanım eşitlemesi | Kapalı | Gizliliği koruyan dışa aktarmayla paylaşılan klasör veya SSH üzerinden kullanımı toplar (sohbet gövdeleri hariç) |
| WebDAV eşitlemesi (Beta) | Kapalı | Kimlik bilgilerini yüklemeden gizli olmayan ayarları, CSS temalarını, özel sözlükleri ve hesap notlarını eşitler |
| Ayar yedekleme ve sıfırlama | - | Taşınabilir JSON ayarlarını (gizli veriler hariç) dışa/içe aktarın veya varsayılanları geri yükleyin |
| Güncelleme kanalı | `Kararlı` | Hakkında bölümünden zorunlu sürüm düşürme olmadan Kararlı ve Beta arasında geçiş yapın |

### Gelişmiş (Beta)

| Ayar | Varsayılan | Açıklama |
| --- | --- | --- |
| Düşünme / Etkinlik çevirisi | Kapalı | Yerleşik ücretsiz motor veya özel yapay zeka modeliyle düşünme bloklarını ve adım özetlerini çevirir; Beta bağımsız hedef dil ekler |
| Yeni sohbet başlıklarını otomatik çevir | Kapalı | Hedef dil dışındaki otomatik oluşturulan başlıkları yerinde çevirir; Beta özel istem ekler |
| Yazım kutusu niyet tahmini | Kapalı | Boş ve beklemedeki yazım kutularında satır içi `Tab` devam önerileri |
| Yazım kutusu istem geliştirici (Beta) | Kapalı | Çalışma alanı bağlamını kullanarak `Alt+Shift+E` (özelleştirilebilir kısayol) ile taslağı yerinde yeniden yazar ve tek tıkla geri yükler |
| Alt ajanlar (Powertools) | Kapalı | Yerel depo görevlerini MCP üzerinden yerel Codex, Claude Code CLI (Beta) veya özel modellere devreder |
| Özel sağlayıcılar ve model seçici | - | Birleşik çok sütunlu seçimle OpenAI, OpenAI Responses, Anthropic ve Gemini sağlayıcılarını yapılandırın |

### Ortam Değişkenleri ve Yollar

| Ad / Yol | Açıklama |
| --- | --- |
| `ANTIGRAVITY_USER_DATA_DIR` | Yalıtılmış profiller için özel Antigravity kullanıcı veri dizini |
| `ANTIGRAVITY_CLI_DATA_DIR` | Özel `agy` CLI veri dizini (varsayılan `~/.gemini/antigravity-cli`) |
| `ANTIGRAVITY_CDP_PORT_FILE` | `DevToolsActivePort` için açık yol (`AGY_BROWSER_ACTIVE_PORT_FILE` da dikkate alınır) |
| `~/.gemini/config/plugins/agy-powertools/` | Kurulu eklenti dosyaları ve çalışma zamanı betikleri |
| `~/.gemini/antigravity/plugin_data/agy-powertools/` | Kayıtlı ayarlar, hesap üst verileri, kota geçmişi ve fiyat önbelleği |

</details>

---

## Topluluk Uzantıları

Aşağıdaki uzantılar topluluk yazarları tarafından bağımsız olarak geliştirilip yayınlanır ve resmi Powertools sürümleriyle birlikte gelmez. Belgelenmiş sınırlar içinde Powertools ile yan yana çalışırlar; kurulum, uyumluluk ve hata bildirimleri her projenin kendi deposuna aittir. Kurmadan önce üçüncü taraf kodlarını inceleyin.

- **[agy-supplier-models](https://github.com/holoiallo/agy-supplier-models)** (geliştirici: [`@holoiallo`](https://github.com/holoiallo), [Releases](https://github.com/holoiallo/agy-supplier-models/releases)): Ana sohbet kullanımı ve araç çağrıları için üçüncü taraf modelleri yerel model seçicide göstermek üzere Powertools özel sağlayıcı ayarlarını yeniden kullanır.
- **[agy-colab-panel](https://github.com/cyscjl/agy-colab-panel)** (geliştirici: [`@cyscjl`](https://github.com/cyscjl), [Releases](https://github.com/cyscjl/agy-colab-panel/releases)): Canlı tutma ve otomatik kuyruk desteğiyle Antigravity içinde Google Colab CU bakiyesini ve RAM/GPU kullanımını görüntüler.

**Tamamlayıcı uzantı geliştirme**: [Tamamlayıcı Eklenti Geliştirme Rehberi](COMPANION_PLUGINS.md) belgesine bakın. Yeni uzantılar `agy-powertools-mods-<slug>` dizin ve kimlik adlandırma kuralına uymalı, Powertools dosyalarını değiştirmeden `~/.gemini/config/plugins/` altına yan yana kurulmalı, enjekte edilen DOM köklerini `data-agy-ext-root` ile işaretlemeli ve paylaşılan tema CSS değişkenleri ile sağlayıcı üst verilerini salt okunur kipte okumalıdır. Ayarlar dizininde yer almak için kaydınızı `plugins/registry.json` dosyasına ekleyen bir pull request açın.

---

## Sürüm Notları

### v2.19.21

**Hata Düzeltmeleri ve Güçlendirme**
- **macos** macOS 15.2 arm64 üzerinde çoklu hesap geçişi ve yeniden başlatma hataları taşınabilir BSD `ps -axww` ve double-fork ile düzeltildi (#432)
- **ui** `GeminiSparkleIcon` içinde erken dönüş sonrası `useId` çağrısının yol açtığı React Error #310 (#436), `/onboarding` sürükleme bölgesinin yüzen şeritleri engellemesi (#441) ve `antigravity-pulse` gibi eklentilerle kenar çubuğu uyumu (#434) düzeltildi
- **conversations** `updateConversationAnnotations` ve konuşma silme RPC konumsal parametreleri düzeltildi (#440); geçici özet atlama kilidi ertelenerek gereksiz yeniden çeviri döngüleri önlendi (#438 / PR #439)
- **sidebar** `/btw` alt satırları okunmuşları koruma, tek tek kaldırma ve okunmuşları temizleme ile uyumlu hâle getirildi (#442)
- **updates** Beta güncelleme denetimi GitHub API `403 / 429` sınırına takıldığında tokensız `releases.atom` yedeği eklendi (#430)
- **subagents** Windows Direct API `edit_file` içinde CRLF / LF satır sonları korundu (#435)

### v2.19.20

**Hata Düzeltmeleri ve Güçlendirme**
- **windows** Windows uygulama içi güncelleyici güçlendirildi: siyah `cmd.exe` penceresi anında kapanır, çift çatallı gözetim ile Antigravity 2.38+ `taskkill /T` kesintisine dayanır, Node >= 22.13 denetimi yapar ve başarısız adaylardan sonraki seçeneğe temiz geçiş sağlar (PR #418)
- **subagents** 400 üzeri alt ajan içeren uzun Swarm sohbetlerindeki imza önbelleği kendini silme döngüsü ve önbellek yükü giderildi (PR #411)
- **accounts** Gecikmeli hesap geçişinden sonra farklı hesaba giren kimlik yuvaları otomatik karantinaya alınır, e-posta/JWT çakışmaları reddedilir ve eylem **Mevcut hesabı kullan** olarak netleştirilir (#405)
- **progress** Yeniden başlatma sonrası takılı kalan `running` durumları temizlendi ve engelleyici `notify_user` turları diskte tamamlandı olarak işaretlendi (#389)
- **i18n** `custom-i18n.json` dosyasının yerleşik Çince girdileri geçersiz kılması sağlandı ve Git terimleri (`Local Checkout`, `Worktree`, `Diff`) iyileştirildi (#409)
- **overview** Koşullu React Hooks sıra hatalarını önlemek için `ProjectUsage` `useState` kancaları erken dönüşten önceye taşındı (PR #419)

### v2.19.19

**Hata Düzeltmeleri**
- **proxy** Windows'ta Antigravity v2.38 güncellemesinden sonra TUN gerektirmeyen bağımsız proxy'nin çalışmaması düzeltildi (#399)
- **ssh** Büyük sohbetlerde akış sırasında yüksek SSH trafiği ve eksik uzak kota sorgu aralığı düzeltildi (#398, PR #407)

### v2.19.18

**Yerelleştirme ve Menü Netliği**
- Antigravity v2.38 yerel dallandırma alt menü öğeleri (`Fork in Current Folder`, `Fork in New Git Worktree` ve ipuçları) tüm 13 arayüz diline çevrildi.
- Yerel dallandırma seçeneklerinden ayırt etmek için kenar çubuğu bağlam menüsündeki ve yanıt alt bilgisindeki Powertools dallandırma eylemleri **Sohbeti dallandır (Powertools)** ve **Yeni sohbete dallandır (Powertools)** olarak etiketlendi; Ayarlar açıklaması alt ajan oturumu uyumluluğu ve otomatik numaralı dal başlıklarını belirtecek şekilde güncellendi.

**Belgeler ve Uygulama İçi Sürüm Notları**
- **Ayarlar -> Hakkında** bölümüne Tayca (`docs/README_TH.md`) yerelleştirilmiş sürüm notları desteği eklendi, tüm 13 dil rehberindeki gerçek istemci ekran görüntüleri yenilendi ve Kararlı ve Beta rehberiyle birlikte Tamamlayıcı Eklenti Geliştirme Rehberi bağlantısı eklendi.

### v2.19.17

**Güvenilirlik ve Düzeltmeler**
- Antivirüs yanlış pozitiflerini azaltmak için Windows uygulama içi güncelleyicinin arka plan çalışanını başlatma biçimi değiştirildi (#382, #396).
- Bir terminal veya süreç eklenti klasörünü tuttuğunda oluşan Windows kaldırma hataları giderildi: kaldırıcı artık önce klasörden çıkar, dosyaları silmeden önce kayıtları temizler ve kilitli kalan öğeleri açıkça listeler.
- Windows'ta VS Code veya diğer Electron düzenleyicilerini başlatırken **Birlikte aç >** seçeneğinin sessizce başarısız olması düzeltildi (#394).
- Yüksek boşta CPU kullanımını gidermek için kenar çubuğu başlık otomatik çevirisindeki periyodik yoklama, dosya ve oturum olay tetikleyicileriyle değiştirildi (#388); çok büyük geçmişlerde kullanım panosunun akıcı kalması için parçalı aktarım ve değişmeyen veriyi atlama eklendi (#387, PR #386).
- Dar düzenler veya açık bir Genel Bakış paneli yerleşik kartları gizlediğinde yerel sohbet taslağı çubuğundaki fare üzeri ipuçları geri getirildi (#390).

**Özellikler ve İyileştirmeler**
- Kenar çubuğu Hızlı Hesap Değiştirici'de her çubuğun altına kompakt sıfırlama geri sayımları eklendi ve çevrimdışı zaman damgaları e-posta satırıyla hizalandı (#393); çoklu hesap görünümlerinin Gemini 5 saatlik ve haftalık kotalarını yan yana gösterebilmesi için **Claude / GPT kotasını gizle** anahtarı ve hızlı simge düğmesi eklendi.

<details>
<summary>Önceki Kararlı sürümler (v2.19.0 - v2.19.16)</summary>

- **v2.19.16**: Yeni kurulumlarda aşama bildirimleri, paralel arama ve bağlam sınırı varsayılan olarak kapatıldı; Markdown dışa aktarma (#282, PR #363), dosya yolunu kopyalama (#361), v2.37/v2.38 için 13 dil çevirisi ve sembolik bağlantı güncelleme düzeltmeleri eklendi (#336, PR #343, #367, #373).
- **v2.19.15**: Antigravity v2.38.0 kenar çubuğu düzen değişikliklerine uyum sağlandı (#338, #341, #360), Sidecar kurtarma düğmesi eklendi (#351), Windows hesap ekleme (#369), kesilmiş araç günlükleri (#325), niyet tahmini çakışması (#366) ve meşgulken satır içi düzenleme korumaları (#326) düzeltildi; 13 dilde ana sayfa selamlaması yerelleştirildi (PR #333) ve tema ile GitLens uyumluluğu düzeltildi (PR #328, #330, #339).
- **v2.19.12 - v2.19.14**: Otomatik geri almalı Windows canlı güncelleme süreç yalıtımı iyileştirildi (#319); Windows kimlik bilgisi yoklamaları ana iş parçacığı dışına alındı (#318) ve boşta SSH eşitleme trafiği azaltıldı (#324); etkin hesap doğrulaması, çıkışa ertelenen macOS geçişi ve uyuşmazlık uyarıları güçlendirildi (PR #296, #300); salt okunur akış durması algılaması ve 90 saniyelik sessizlik bildirimleri eklendi (#297); Linux X11 açılır pencere kırpılması düzeltildi (PR #236); Genel Bakış'a isteğe bağlı Codex kota rozetleri (#316) ve kenar çubuğu izleme grubuna yerel bağlam menüleri eklendi (PR #302).
- **v2.19.9 - v2.19.11**: Dar pencerelerde yerel sohbet taslağı korundu (#280); harici alt ajanlar için Codex hız kademeleri eklendi (PR #295); yazım kutusu bağlam ve hız açılır panelleri genişletildi (#264) ve Genel Bakış çapraz filtreleme ile ayrıntı bağlantıları eklendi (#275); proxy yönlendirmesi ve güncelleme dosyası denetimleri iyileştirildi (#283, #291).
- **v2.19.6 - v2.19.8**: 1-32 MiB büyük pano metni yapıştırma dönüştürmesi eklendi (PR #265); otomatik geçiş için kota grubu hedeflemesi eklendi (#250); Genel Bakış'a Ort. TTFT sütunu (PR #234) ve isteğe bağlı paylaşılan kota havuzu anahtarı (#237) eklendi; büyük geçmiş performansı ve arka plan `/btw` takibi iyileştirildi.
- **v2.19.3 - v2.19.5**: Tayca 13. arayüz dili olarak eklendi ve canlı kur gösterimi 16 küresel para birimine genişletildi (PR #232); arka plan kota yoklaması sıkılaştırıldı (#231); PowerShell ConstrainedLanguage kurulumları ve Windows güncelleme doğrulaması düzeltildi (#210, PR #213); eşzamansız alt ajan başlatmaları ve fiyatlandırılmamış model takibi iyileştirildi (#182, #183).
- **v2.19.0 - v2.19.2**: Kararlı/Beta kanal geçişi, özel CSS düzenleyici (#184), otomatik başlık çevirisi (PR #175), proje kullanım dağılımı, Linux SSH çoklu hesap desteği (#170), kenar çubuğu çalışan izleme grubu ve Windows doğrudan başlatma kısayolları (#168) eklendi.

</details>

<details>
<summary>Geçmiş sürümler (v2.10.0 - v2.18.0)</summary>

- **v2.18.0**: Sabitlenebilir bölme ve tam çalışma alanıyla yerel depo görevlerini MCP üzerinden yerel OpenAI Codex veya özel sağlayıcılara devreden harici alt ajanlar (Powertools) yayınlandı.
- **v2.17.0 - v2.17.3**: Düşünme çevirisi, yazım kutusu niyet tahmini, 4 protokollü özel sağlayıcılar, çoklu cihaz kullanım eşitlemesi, yerel proxy otomatik algılama, uzun yapıştırma `.txt` eki, çift halkalı kota göstergesi, 3D ilerleme küresi ve sıkıştırma muhasebesi eklendi.
- **v2.15.0 - v2.16.14**: Ayarlar aranabilir sekmelere ayrıldı; `agy` CLI kullanımı birleştirildi; yazım kutusu ve kenar çubuğu kenar ışınları, başlık çubuğu hızlı genel bakış, yerel seçicide tam metin arama, dinamik **Birlikte aç >** ve 9 ek arayüz dili eklendi.
- **v2.10.0 - v2.14.3**: Antigravity 2.32 - 2.35 uyumluluğu, çoklu hesap geçişi, TUN'suz proxy, SSH uzak istatistikleri, WSL2 desteği, doğrulanmış uygulama içi güncellemeler, oturum dallandırma ve satır içi mesaj düzenleme eklendi.

</details>

---

## Lisans ve Bağlantılar

- **Lisans**: [MIT License](../LICENSE)
- **Sorunlar**: [GitHub Issues](https://github.com/WhiteBr1ck/agy-powertools/issues) (işletim sisteminizi, Antigravity sürümünüzü ve eklenti sürümünüzü ekleyin)
- **Topluluk**: [LINUX DO](https://linux.do/)
