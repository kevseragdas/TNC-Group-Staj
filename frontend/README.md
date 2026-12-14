# TaskFlow — Görev Yönetim Paneli (Frontend)

ReactJS, TypeScript ve Tailwind CSS ile geliştirilmiş, ekip görevlerini yönetmeye yarayan bir **görev takip uygulaması**. TODO App mantığı üzerine kurulmuştur; veriler tarayıcının **LocalStorage** alanında saklanır, böylece sayfa yenilense bile kaybolmaz.

**Canlı Demo:** https://kevser-taskflow.netlify.app

![TaskFlow Ana Ekran](screenshots/taskflow-anasayfa.png)

## Özellikler

- ✅ **Ekleme:** Form üzerinden yeni görev oluşturma (başlık, açıklama, atanan kişi, proje, öncelik, durum, teslim tarihi)
- ✅ **Listeleme:** Görevlerin kartlar halinde listelenmesi
- ✅ **Güncelleme:** Görev bilgilerini düzenleme ve kart üzerinden hızlıca durum değiştirme
- ✅ **Silme:** Onay penceresi ile görev silme
- ✅ Başlık, kişi veya projeye göre **arama**
- ✅ Durum ve önceliğe göre **filtreleme**, tarihe/önceliğe göre **sıralama**
- ✅ Toplam, bekleyen, devam eden, tamamlanan ve geciken görev **istatistikleri**
- ✅ Tamamlanma oranı göstergesi
- ✅ Teslim tarihi geçmiş görevlerin vurgulanması
- ✅ Form doğrulama ve işlem bildirimleri
- ✅ Mobil uyumlu (responsive) tasarım

## Kullanılan Teknolojiler

- **ReactJS 19** - Arayüz kütüphanesi
- **TypeScript** - Tip güvenliği
- **Vite** - Geliştirme ve build aracı
- **Tailwind CSS 4** - Stil
- **LocalStorage** - Veri saklama
- **Netlify** - Yayına alma

## Kurulum ve Çalıştırma

### Gereksinimler
- Node.js 20 veya üzeri
- npm

### Adımlar

1. **Projeyi indirin:**
   ```bash
   git clone https://github.com/kevseragdas/TNC-Group-Staj.git
   cd TNC-Group-Staj/frontend
   ```

2. **Bağımlılıkları yükleyin:**
   ```bash
   npm install
   ```

3. **Geliştirme sunucusunu başlatın:**
   ```bash
   npm run dev
   ```

Uygulama http://localhost:5173 adresinde açılır.

### Production Build

```bash
npm run build
npm run preview
```

## Netlify ile Yayına Alma

1. [Netlify](https://app.netlify.com) hesabına giriş yapın.
2. **Add new site → Import an existing project** seçin ve GitHub reposunu bağlayın.
3. Ayarları şu şekilde girin:
   - **Base directory:** `frontend`
   - **Build command:** `npm run build`
   - **Publish directory:** `frontend/dist`
4. **Deploy** butonuna basın.

Build ayarları `netlify.toml` dosyasında da tanımlıdır.

## Proje Yapısı

```
frontend/
├── public/
│   └── favicon.svg
├── screenshots/
│   └── taskflow-anasayfa.png
├── src/
│   ├── components/
│   │   ├── Badge.tsx
│   │   ├── ConfirmDialog.tsx
│   │   ├── FilterBar.tsx
│   │   ├── Header.tsx
│   │   ├── Modal.tsx
│   │   ├── StatsCards.tsx
│   │   ├── TaskCard.tsx
│   │   ├── TaskFormModal.tsx
│   │   ├── TaskList.tsx
│   │   └── Toast.tsx
│   ├── hooks/
│   │   └── useTasks.ts
│   ├── interfaces/
│   │   └── task.ts
│   ├── pages/
│   │   └── TasksPage.tsx
│   ├── utils/
│   │   ├── constants.ts
│   │   ├── date.ts
│   │   └── storage.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── netlify.toml
├── package.json
└── vite.config.ts
```

| Klasör | Açıklama |
|---|---|
| `components` | Tekrar kullanılabilir arayüz bileşenleri |
| `pages` | Sayfa bileşenleri |
| `interfaces` | TypeScript tip tanımları |
| `hooks` | CRUD işlemlerini yöneten özel hook |
| `utils` | LocalStorage, tarih ve sabit değer yardımcıları |
