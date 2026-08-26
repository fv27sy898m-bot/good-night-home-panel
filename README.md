# Good Night Home — Operasyon Paneli (Bağımsız Web Sürümü)

Bu klasör, Claude içinde hazırladığınız uygulamanın kendi alan adınızda
yayınlayabileceğiniz bağımsız (standalone) bir web sitesi haline
getirilmiş halidir.

## Bilmeniz gereken en önemli şey

Bu sürüm, verileri (ürünler, siparişler, UGC başvuruları vb.)
**tarayıcının `localStorage`'ında** saklar. Yani:

- Veriler yalnızca **kaydettiğiniz cihaz + tarayıcıda** kalıcıdır.
- Farklı bir cihazdan veya ortağınızın tarayıcısından girdiğinizde
  **farklı/boş bir veri seti** görürsünüz — otomatik senkronizasyon yoktur.
- Tarayıcı geçmişini/verilerini temizlerseniz kayıtlar silinir.

Tek kişilik/tek cihazlı kullanım veya hızlıca canlıya almak için bu
yeterlidir. Siz ve ortağınızın **aynı** verileri görmesini istiyorsanız,
aşağıdaki "Sonraki Adım: Gerçek Veritabanı" bölümüne bakın.

---

## 1) Bilgisayarınızda deneme (isteğe bağlı)

Node.js kurulu olmalı (https://nodejs.org, LTS sürüm yeterli).

```bash
npm install
npm run dev
```

Terminalde çıkan `http://localhost:5173` adresini tarayıcıda açarak
uygulamayı deneyebilirsiniz.

---

## 2) Yayına Alma (Deploy)

Ana siteniz (`goodnighthome.com`) zaten bir yerde barınıyorsa, bu paneli
**onun bir alt klasörü** olarak eklemek (ör. `goodnighthome.com/admin/`)
mümkündür — tıpkı WordPress'te `/wp-admin/` gibi. Hangi yöntemin size
uygun olduğu, ana sitenizin nasıl barındığına bağlı:

### A) Ana siteniz klasik bir hosting'de (cPanel / FTP ile dosya yükleniyor)

1. `vite.config.js` içindeki `base: "/admin/"` satırını olduğu gibi bırakın
   (klasör adınız farklıysa, ör. `/panel/`, onu yazın).
2. Bilgisayarınızda (Node.js kuruluyken):
   ```bash
   npm install
   npm run build
   ```
   Bu komut bir `dist` klasörü oluşturur — sitenin derlenmiş hali budur.
3. `dist` klasörünün **içindeki dosyaları** (klasörün kendisini değil,
   içindekileri) FTP/cPanel Dosya Yöneticisi ile sitenizin ana dizininde
   `admin` adlı bir klasör açıp oraya yükleyin.
4. `https://goodnighthome.com/admin/` adresi artık çalışır.

### B) Ana siteniz de Vercel/Netlify'da barınıyor

Bu durumda iki proje aynı domain altında "yönlendirme" (rewrite) ile
birleştirilir. Ana sitenizin projesine, `/admin/*` isteklerini bu
panelin dağıtımına yönlendiren bir kural eklenir (Vercel'de
`vercel.json` üzerinden `rewrites`). Bu adım ana sitenizin hangi
teknolojiyle yapıldığına göre değişir — ana sitenizin nasıl
barındığını söylerseniz bu adımı sizin için netleştirebilirim.

### C) Ayrı bir alt alan adı istiyorsanız (`panel.goodnighthome.com`)

`vite.config.js` içindeki `base: "/admin/"` satırını `base: "/"` yapıp
bir önceki mesajda anlatılan Vercel + CNAME adımlarını izleyin — bu
durumda klasör mantığına hiç gerek kalmaz, daha basittir.

---

## 3) Sonraki Adım: Gerçek Veritabanı (Çoklu Cihaz / Ortak Kullanım)

`localStorage` yerine gerçek bir veritabanına geçmek isterseniz
(siz ve ortağınız aynı verileri görsün, farklı cihazlardan erişilsin),
en pratik ücretsiz seçenek **Supabase**'tir (supabase.com):

1. Ücretsiz Supabase hesabı açıp yeni bir proje oluşturursunuz.
2. Ürünler, siparişler, tedarikçiler, UGC başvuruları için birer
   tablo oluşturulur.
3. `src/App.jsx` içindeki `loadKey` / `saveKey` fonksiyonları,
   `localStorage` yerine Supabase'in JavaScript istemcisini
   kullanacak şekilde güncellenir (yaklaşık 20-30 satırlık bir
   değişiklik — mantık aynı kalır, sadece veri kaynağı değişir).
4. Bu noktada isterseniz gerçek kullanıcı girişi (e-posta/şifre)
   de eklenebilir; şu anki basit şifre kilidi tarayıcı tarafında
   kalmaya devam eder ya da tamamen Supabase Auth ile değiştirilir.

Bu adımı istediğinizde ben de kurulumunu birlikte yapabilirim —
Supabase proje URL'nizi ve API anahtarınızı paylaşmanız yeterli
(bunlar gizli tutulması gereken bilgilerdir, sadece siz oluşturup
saklamalısınız).

---

## Klasör içeriği

```
good-night-home-panel/
├── index.html          # Ana HTML dosyası
├── package.json        # Bağımlılıklar
├── vite.config.js       # Vite yapılandırması
├── src/
│   ├── main.jsx          # React giriş noktası
│   └── App.jsx           # Uygulamanın tamamı (tüm modüller burada)
└── README.md            # Bu dosya
```
