# TaskFlow API — Görev ve Proje Yönetim Sistemi

Node.js ve Express.js ile geliştirilmiş, ekip içindeki görevleri oluşturma, çalışanlara atama, durum ve öncelik takibi yapma ile temel raporlama sağlayan bir **REST API**.

> Proje tanıtım dokümanı: [docs/PROJE_TANITIM.md](docs/PROJE_TANITIM.md)
> API dokümantasyonu: [docs/API_DOKUMANTASYONU.md](docs/API_DOKUMANTASYONU.md)

---

## Kurulum Notu

### Gereksinimler
- [Node.js](https://nodejs.org/) 18 veya üzeri (geliştirme Node 24 ile yapıldı)
- npm (Node.js ile birlikte gelir)
- Test için [Postman](https://www.postman.com/downloads/)

### 1. Projeyi indirin
```bash
git clone https://github.com/kevseragdas/TNC-Group-Staj.git
cd TNC-Group-Staj/backend
```

### 2. Bağımlılıkları kurun
```bash
npm install
```

### 3. Sunucuyu çalıştırın
```bash
npm start
```
Geliştirme sırasında, dosya değiştikçe otomatik yeniden başlatmak için:
```bash
npm run dev
```

Konsolda şu mesajı görmelisiniz:
```
TaskFlow API çalışıyor: http://localhost:3000
```
Farklı bir port için: `PORT=4000 npm start` (PowerShell'de: `$env:PORT=4000; npm start`)

### 4. Test edin
Tarayıcıda `http://localhost:3000/tasks` adresini açın veya Postman'de
**Import → `postman/TaskFlow.postman_collection.json`** dosyasını içe aktarıp istekleri sırayla çalıştırın.

---

## Klasör Yapısı

```
backend/
├── data/
│   └── tasks.json              # Veriler (JSON dosyası olarak saklanır)
├── docs/
│   ├── PROJE_TANITIM.md        # Proje tanıtım dokümanı
│   └── API_DOKUMANTASYONU.md   # Endpoint açıklamaları ve örnekler
├── postman/
│   └── TaskFlow.postman_collection.json
├── screenshots/                # Postman test ekran görüntüleri
├── src/
│   ├── server.js               # Sunucuyu başlatır
│   ├── app.js                  # Express ayarları, middleware ve route bağlantıları
│   ├── routes/                 # Routing: hangi URL hangi fonksiyona gider
│   │   ├── taskRoutes.js
│   │   └── reportRoutes.js
│   ├── controllers/            # İş mantığı (CRUD, filtreleme, raporlar)
│   │   ├── taskController.js
│   │   └── reportController.js
│   ├── middlewares/
│   │   ├── logger.js           # Tüm istekleri loglar (zorunlu)
│   │   ├── validateTask.js     # Veri doğrulama (isteğe bağlı)
│   │   ├── notFound.js         # 404 yanıtı
│   │   └── errorHandler.js     # Merkezi hata yönetimi
│   └── data/
│       └── db.js               # JSON dosyasını okuma/yazma
├── package.json
└── README.md
```

## Endpoint Özeti

| Method | Endpoint | Açıklama |
|---|---|---|
| POST | `/tasks` | Yeni görev ekler |
| GET | `/tasks` | Tüm görevleri listeler |
| GET | `/tasks/:id` | Görev detayını getirir |
| PUT / PATCH | `/tasks/:id` | Görevi günceller |
| DELETE | `/tasks/:id` | Görevi siler |
| GET | `/tasks?status=completed` | Duruma göre filtreler |
| GET | `/tasks?priority=high` | Önceliğe göre filtreler |
| GET | `/tasks/search?keyword=backend` | Başlık/açıklamada arar |
| GET | `/tasks/assignee/:name` | Kişiye atanmış görevler |
| GET | `/tasks?page=1&limit=10` | Sayfalama |
| GET | `/tasks?sort=createdAt&order=desc` | Sıralama |
| GET | `/reports/completed` | Tamamlanan görev sayısı |
| GET | `/reports/pending` | Bekleyen görev sayısı |
| GET | `/reports/summary` | Genel sistem özeti |

## Loglama

Her istek, **logger middleware** tarafından hem konsola hem de `logs/requests.log` dosyasına yazılır:
```
[2026-12-08T18:27:38.516Z] POST /tasks -> 201 (2ms)
[2026-12-08T18:27:38.961Z] GET /tasks/4 -> 404 (1ms)
```

## Test Ekran Görüntüleri

Postman testlerinin ekran görüntüleri [screenshots/](screenshots/) klasöründedir.

| İşlem | Görüntü |
|---|---|
| Görev Ekleme | ![POST](screenshots/1-post-gorev-ekle.png) |
| Görev Listeleme | ![GET](screenshots/2-get-gorev-listele.png) |
| Görev Detayı | ![GET id](screenshots/3-get-gorev-detay.png) |
| Görev Güncelleme | ![PUT](screenshots/4-put-gorev-guncelle.png) |
| Görev Silme | ![DELETE](screenshots/5-delete-gorev-sil.png) |

## Kullanılan Teknolojiler
- Node.js
- Express.js 5
- JSON dosya tabanlı veri saklama (`fs` modülü)
- Postman
