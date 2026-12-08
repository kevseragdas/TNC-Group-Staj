# TaskFlow — Proje Tanıtım Dokümanı

**Proje:** TaskFlow – Görev ve Proje Yönetim Sistemi API'si
**Kapsam:** Node.js ile Backend Programlama – Bitirme Projesi
**Hazırlayan:** Kevser Ağdaş
**Tarih:** Aralık 2026

---

## 1. Projenin Amacı

Bu projenin amacı, eğitim boyunca öğrenilen Node.js, Express.js, REST API, routing, middleware ve CRUD konularını gerçek hayatta kullanılabilecek bir uygulama üzerinde göstermektir. Sonuçta, bir yazılım ekibinin görevlerini yönetebileceği, çalışan bir REST API ortaya çıkmıştır.

## 2. Senaryo

Bir yazılım şirketi; ekipteki görevleri, projeleri ve çalışanların sorumluluklarını tek bir sistemden takip etmek istiyor. Şu an görevler dağınık biçimde (mesajlaşma, tablolar vb.) takip ediliyor ve kimin ne üzerinde çalıştığı, hangi işin geciktiği net görülemiyor.

TaskFlow bu sorunu şöyle çözer:
- Proje yöneticisi yeni bir görev oluşturur ve bir çalışana **atar**.
- Görevin **önceliği** (low / medium / high) belirlenir.
- Çalışan görev üzerinde çalıştıkça **durumunu** günceller: `pending` → `in-progress` → `completed`.
- Yönetici görevleri duruma, önceliğe veya kişiye göre **filtreleyebilir**, **arama** yapabilir.
- **Raporlar** ile tamamlanan/bekleyen görev sayılarını ve genel durumu görebilir.

## 3. Veri Modeli (Görev / Task)

| Alan | Tip | Açıklama |
|---|---|---|
| `id` | number | Otomatik artan benzersiz numara |
| `title` | string | Görev başlığı (zorunlu, en az 3 karakter) |
| `description` | string | Görev açıklaması (isteğe bağlı, en fazla 500 karakter) |
| `status` | string | `pending`, `in-progress`, `completed` (varsayılan: `pending`) |
| `priority` | string | `low`, `medium`, `high` (varsayılan: `medium`) |
| `assignee` | string | Görevin atandığı çalışan (zorunlu) |
| `project` | string | Görevin ait olduğu proje (isteğe bağlı) |
| `dueDate` | string (tarih) | Son teslim tarihi, örn. `2026-12-20` (isteğe bağlı) |
| `createdAt` | string (ISO tarih) | Oluşturulma zamanı (otomatik) |
| `updatedAt` | string (ISO tarih) | Son güncellenme zamanı (otomatik) |

Veriler `data/tasks.json` dosyasında JSON formatında saklanır. Böylece veritabanı kurmadan, sunucu yeniden başlasa bile veriler korunur.

## 4. Sistem Mimarisi

Proje katmanlı bir yapıda tasarlanmıştır:

```
İstek (Postman)
   │
   ▼
app.js ── Logger Middleware ── express.json()
   │
   ▼
Routes (taskRoutes / reportRoutes)      → Hangi URL hangi fonksiyona gider
   │
   ▼
Validation Middleware (POST / PUT)      → Hatalı veriyi 400 ile reddeder
   │
   ▼
Controllers (taskController / reportController) → İş mantığı
   │
   ▼
data/db.js  ⇄  data/tasks.json           → Veri okuma / yazma
```

- **Routes:** Sadece URL ve HTTP methodlarını tanımlar.
- **Controllers:** Görev ekleme, listeleme, güncelleme gibi asıl işi yapar.
- **Middlewares:** Her istekte çalışan ortak işler (loglama, doğrulama, hata yönetimi).
- **Data katmanı:** JSON dosyasına erişimi tek bir yerde toplar.

## 5. Temel Sistem Özellikleri

### Zorunlu
- ✅ **Görev Ekleme** – `POST /tasks`
- ✅ **Görev Listeleme** – `GET /tasks`
- ✅ **Görev Detayı** – `GET /tasks/:id`
- ✅ **Görev Güncelleme** – `PUT /tasks/:id`
- ✅ **Görev Silme** – `DELETE /tasks/:id`
- ✅ **Logger Middleware** – Her isteğin method, endpoint, zaman damgası, durum kodu ve süresi konsola ve `logs/requests.log` dosyasına yazılır.
- ✅ **Postman Testleri** – Tüm CRUD uçları için hazır koleksiyon ve test scriptleri.

### İsteğe Bağlı (ek olarak yapıldı)
- ✅ Filtreleme (durum, öncelik, kişi, proje), arama, sayfalama ve sıralama
- ✅ Validation middleware (`title`, `description`, `priority`, `assignee`, `status`, `dueDate`) – hatalı veride `400 Bad Request` ve açıklayıcı mesaj
- ✅ Raporlama servisleri – tamamlanan, bekleyen görevler ve genel özet (durum/öncelik/kişi/proje dağılımı, tamamlanma oranı, geciken görev sayısı)
- ✅ API dokümantasyonu – [API_DOKUMANTASYONU.md](API_DOKUMANTASYONU.md)

### Hata Yönetimi
- Olmayan görev → `404 Not Found`
- Tanımsız adres → `404 Not Found`
- Eksik/hatalı veri veya bozuk JSON → `400 Bad Request`
- Beklenmeyen sunucu hatası → `500 Internal Server Error`

## 6. Kullanılan Teknolojiler

- **Node.js** – Çalışma ortamı
- **Express.js** – Sunucu ve routing
- **fs / path** (Node.js yerleşik modülleri) – JSON dosya işlemleri ve log dosyası
- **Postman** – API testleri
