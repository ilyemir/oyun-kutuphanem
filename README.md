# Oyun Kütüphanem
Google Drive linki:https://drive.google.com/drive/u/0/folders/1CsrT6UwYZTd96rxVSa-lxyes0Lpejwh-
Ramazan Emir Alkan

**Oyun Kütüphanem**, oyuncuların oynadıkları, bitirdikleri veya gelecekte oynamayı planladıkları dijital oyunları tarayıcı tabanlı olarak kayıt altına almalarını, puanlamalarını ve filtrelemelerini sağlayan kişisel bir backlog yönetim uygulamasıdır.

Proje, Ankara Üniversitesi Bilgisayar Mühendisliği Bölümü **BLM2537 Ağ Tabanlı Programlamaya Giriş** dersi kapsamında herhangi bir harici framework, kütüphane veya arka uç (backend) sunucusuna bağımlı kalmadan saf **HTML5**, **CSS3** ve **Vanilla JavaScript (ES6+)** kullanılarak geliştirilmiştir.

---

## Temel İşlevler

- **Yerel Veri Kalıcılığı (CRUD):** Eklenen her oyun tarayıcının `localStorage` alanı üzerinde JSON formatında saklanır. Sayfa yenilendiğinde veya tarayıcı kapatılıp açıldığında veriler korunur.
- **250 Oyunluk Otomatik Tamamlama Kataloğu:** Oyun ekleme ekranında HTML5 `<datalist>` yapısı ile entegre çalışan yerel veri seti sayesinde popüler oyun adları yazılırken otomatik öneri sunulur ve oyun seçildiği anda kategori/tür alanı otomatik doldurulur.
- **Başucu Oyunlarım Vitrini:** Ana sayfada yer alan 4 yuvalı vitrin alanında, kütüphaneden favori olarak işaretlenen (`★ Vitrinde`) en fazla 4 oyun ön plana çıkarılır. Boş kalan yuvalar doğrudan kütüphane sayfasına yönlendirme sağlar.
- **Kütüphane Özeti ve Puan Dağılım Histogramı:** Toplam oyun sayısı, bitirilen oyun adedi, istek listesi sayısı ve puanlanan oyunların genel ortalaması dinamik olarak hesaplanır. Ayrıca 1 ile 10 arasındaki puanların dağılımı CSS Grid tabanlı dikey çubuk grafik (histogram) üzerinde görselleştirilir.
- **Çok Kriterli Arama, Filtreleme ve Sıralama:** Kütüphane arşivinde oyun adı, tür, platform veya inceleme notu üzerinden anlık metin araması yapılabilir; sonuçlar platforma (`PC`, `PlayStation`, `Xbox`, `Nintendo`, `Mobil`), oynama durumuna (`Oynanıyor`, `Bitti`, `İstek Listesi`, `Başucu Favorileri`) ve puana/alfabetik sıraya göre daraltılabilir.
- **Satır İçi (Inline) Güncelleme:** Kütüphane listesindeki her oyunun puanı, oynama durumu ve vitrin durumu ayrı bir düzenleme sayfasına gitmeye gerek kalmadan doğrudan liste satırı üzerinden değiştirilebilir.
- **Çift Tema Desteği:** Varsayılan koyu tema ve yüksek kontrastlı açık tema (`body.acik-tema`) arasında tek tıkla geçiş yapılabilir; kullanıcı tema tercihi `localStorage` içerisinde tutulur.
- **Hızlı Örnek Veri Yükleme:** İlk kez giriş yapan veya sistemi test etmek isteyen kullanıcılar için tek tıkla 16 farklı oyundan oluşan örnek veri seti kütüphaneye aktarılabilir.

---

## Dizin Yapısı

```text
oyun-kutuphanem/
├── index.html          # Ana sayfa: Karşılama alanı, Başucu Vitrini, Kütüphane Özeti ve Puan Histogramı
├── kutuphane.html      # Arşiv sayfası: Arama, filtreleme, sıralama ve satır içi oyun yönetimi
├── oyun-ekle.html      # Veri giriş sayfası: 250 oyunluk katalog destekli yeni oyun ekleme formu
├── hakkinda.html       # Proje dökümantasyonu: Teknik katman tablosu ve geliştirici bilgileri
├── css/
│   └── stil.css        # CSS değişkenleri, tema kuralları, tipografi tanımları ve responsive düzen
├── js/
│   ├── uygulama.js     # LocalStorage yönetimi, CRUD fonksiyonları, tema kontrolü ve örnek veri yükleyici
│   └── oyun-verisi.js  # Otomatik tamamlama için 250 oyundan oluşan statik katalog dizisi
├── fonts/
│   ├── Redaction20-Regular.ttf
│   ├── Redaction35-Regular.ttf
│   └── Redaction70-Bold.ttf
└── img/
    └── istatistik.jpeg # Kütüphane Özeti bölüm başlığı ikonu


    
