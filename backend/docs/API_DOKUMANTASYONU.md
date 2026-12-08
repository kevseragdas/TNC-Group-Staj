# TaskFlow API Dokümantasyonu

**Base URL:** `http://localhost:3000`
Tüm istek ve yanıtlar JSON formatındadır. POST/PUT isteklerinde `Content-Type: application/json` başlığı gönderilmelidir.

Tüm yanıtlar şu yapıdadır:
```json
{ "success": true, "message": "...", "data": { } }
```

---

## 1. Görev Ekle — `POST /tasks`

**Body:**
```json
{
  "title": "Login sayfası API bağlantısı",
  "description": "Frontend login formunu backend'e bağla",
  "priority": "high",
  "assignee": "kevser",
  "project": "TaskFlow",
  "dueDate": "2026-12-20"
}
```
Zorunlu alanlar: `title`, `assignee`. `status` gönderilmezse `pending`, `priority` gönderilmezse `medium` olur.

**Yanıt – 201 Created:**
```json
{
  "success": true,
  "message": "Görev oluşturuldu.",
  "data": {
    "id": 4,
    "title": "Login sayfası API bağlantısı",
    "description": "Frontend login formunu backend'e bağla",
    "status": "pending",
    "priority": "high",
    "assignee": "kevser",
    "project": "TaskFlow",
    "dueDate": "2026-12-20",
    "createdAt": "2026-12-08T18:27:38.517Z",
    "updatedAt": "2026-12-08T18:27:38.517Z"
  }
}
```

**Yanıt – 400 Bad Request** (hatalı veri):
```json
{
  "success": false,
  "message": "Doğrulama hatası",
  "errors": [
    "title zorunludur ve en az 3 karakter olmalıdır.",
    "priority şu değerlerden biri olmalıdır: low, medium, high."
  ]
}
```

## 2. Görevleri Listele — `GET /tasks`

**Yanıt – 200 OK:**
```json
{ "success": true, "count": 3, "data": [ { "id": 1, "title": "..." } ] }
```

İsteğe bağlı query parametreleri (birlikte kullanılabilir):

| Parametre | Örnek | Açıklama |
|---|---|---|
| `status` | `?status=completed` | Duruma göre filtre |
| `priority` | `?priority=high` | Önceliğe göre filtre |
| `assignee` | `?assignee=musa` | Kişiye göre filtre |
| `project` | `?project=TaskFlow` | Projeye göre filtre |
| `sort` | `?sort=createdAt` | Sıralama alanı: id, title, priority, status, createdAt, updatedAt, dueDate |
| `order` | `?order=desc` | `asc` (varsayılan) veya `desc` |
| `page`, `limit` | `?page=1&limit=10` | Sayfalama |

Sayfalama kullanıldığında yanıta `total`, `page`, `totalPages` alanları eklenir.

## 3. Görev Detayı — `GET /tasks/:id`

- **200 OK:** `{ "success": true, "data": { ...görev } }`
- **404 Not Found:** `{ "success": false, "message": "99 id'li görev bulunamadı." }`

## 4. Görev Güncelle — `PUT /tasks/:id` (veya `PATCH`)

Sadece gönderilen alanlar güncellenir; `updatedAt` otomatik yenilenir. `id` ve `createdAt` değiştirilemez.

**Body:**
```json
{ "status": "in-progress", "priority": "medium" }
```
- **200 OK:** `{ "success": true, "message": "Görev güncellendi.", "data": { ... } }`
- **400 / 404:** Hatalı veri veya olmayan görev.

## 5. Görev Sil — `DELETE /tasks/:id`

- **200 OK:** `{ "success": true, "message": "Görev silindi.", "data": { ...silinen görev } }`
- **404 Not Found:** Görev yoksa.

---

## Ek Endpoint'ler

### Görev Arama — `GET /tasks/search?keyword=backend`
Başlık veya açıklamada (büyük/küçük harf duyarsız) arar. `keyword` yoksa `400`.

### Kişiye Göre Listeleme — `GET /tasks/assignee/:name`
Örn. `GET /tasks/assignee/musa`

### Raporlar
| Endpoint | Açıklama |
|---|---|
| `GET /reports/completed` | `completedCount` + tamamlanan görevler |
| `GET /reports/pending` | `pendingCount` + tamamlanmamış görevler |
| `GET /reports/summary` | Genel özet |

`GET /reports/summary` örnek yanıt:
```json
{
  "success": true,
  "data": {
    "totalTasks": 3,
    "completionRate": "%33",
    "overdueTasks": 0,
    "byStatus": { "completed": 1, "in-progress": 1, "pending": 1 },
    "byPriority": { "high": 1, "medium": 1, "low": 1 },
    "byAssignee": { "musa": 2, "kevser": 1 },
    "byProject": { "TaskFlow": 3 }
  }
}
```

## HTTP Durum Kodları

| Kod | Anlamı |
|---|---|
| 200 | Başarılı |
| 201 | Kayıt oluşturuldu |
| 400 | Hatalı / eksik veri, bozuk JSON |
| 404 | Kayıt veya endpoint bulunamadı |
| 500 | Sunucu hatası |
