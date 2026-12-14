# NovaStore E-Ticaret Veri Yönetim Sistemi

NovaStore adlı bir e-ticaret girişimi için hazırlanmış ilişkisel veri tabanı projesi. Ürün, kategori, müşteri ve sipariş verilerinin saklanması ve bu verilerden raporlar üretilmesi amaçlanmıştır.

## Proje Dosyaları

| Dosya | Açıklama |
|---|---|
| [KevserAgdas_NovaStore_Proje.sql](KevserAgdas_NovaStore_Proje.sql) | Tüm SQL kodları (tablolar, veri girişi, sorgular, view, yedekleme) |
| [KevserAgdas_NovaStore_Proje.docx](KevserAgdas_NovaStore_Proje.docx) | Kodlar, sorgu sonuçlarının ekran görüntüleri ve açıklamalar |
| [KevserAgdas_NovaStore_Proje.png](KevserAgdas_NovaStore_Proje.png) | İlişkisel veri tabanı diyagramı |

## Veri Tabanı Diyagramı

![NovaStoreDB Diyagramı](KevserAgdas_NovaStore_Proje.png)

## Tablolar

| Tablo | Açıklama |
|---|---|
| Categories | Ürün kategorileri |
| Products | Ürün adı, fiyat, stok ve kategori bilgisi |
| Customers | Müşteri adı, şehir ve e-posta (benzersiz) |
| Orders | Sipariş tarihi ve toplam tutar |
| OrderDetails | Sipariş ile ürünleri bağlayan ara tablo (adet bilgisi) |

Tablolarda `PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE`, `CHECK` ve `DEFAULT` kısıtlamaları kullanılmıştır.

## İçerik

- **Bölüm 1:** `NovaStoreDB` veri tabanı ve 5 tablonun oluşturulması
- **Bölüm 2:** 5 kategori, 12 ürün, 6 müşteri, 10 sipariş ve 20 sipariş detayının eklenmesi
- **Bölüm 3:** Raporlama sorguları
  1. Stoğu 20'den az olan ürünler
  2. Müşterilerin sipariş tarihleri (INNER JOIN)
  3. Ahmet Yılmaz'ın aldığı ürünler ve kategorileri (5 tablolu JOIN)
  4. Kategori bazında ürün sayısı (LEFT JOIN, GROUP BY)
  5. Müşteri bazında toplam ciro (SUM)
  6. Siparişlerin üzerinden geçen gün sayısı (DATEDIFF)
- **Bölüm 4:** `vw_SiparisOzet` view'ı ve `BACKUP DATABASE` ile yedekleme

## Çalıştırma

1. SQL Server ve SQL Server Management Studio (SSMS) kurulu olmalıdır.
2. Yedekleme adımı için `C:\Yedek` klasörü oluşturulmalıdır.
3. SSMS'te `KevserAgdas_NovaStore_Proje.sql` dosyasını açıp **Execute (F5)** ile çalıştırın.

Script her çalıştırıldığında veri tabanını sıfırdan oluşturur.

## Kullanılan Teknolojiler

- Microsoft SQL Server 2022 Express
- SQL Server Management Studio (SSMS)
- T-SQL
