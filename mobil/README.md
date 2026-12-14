# Mini Katalog Uygulaması

Flutter ile geliştirilmiş, ürünlerin listelendiği, detaylarının incelendiği ve sepete eklenebildiği bir **mobil katalog uygulaması**. Ürün verileri JSON dosyasından okunur (API simülasyonu), sepet işlemleri uygulama içinde yönetilir.

## Ekran Görüntüleri

| Ana Sayfa | Ürün Detayı | Sepet |
|---|---|---|
| ![Ana Sayfa](screenshots/1-ana-sayfa.jpg) | ![Ürün Detayı](screenshots/2-urun-detayi.jpg) | ![Sepet](screenshots/3-sepet.jpg) |

| Sipariş Onayı | Boş Sepet | Arama ve Filtre |
|---|---|---|
| ![Sipariş Onayı](screenshots/4-siparis-onayi.jpg) | ![Boş Sepet](screenshots/5-bos-sepet.jpg) | ![Arama ve Filtre](screenshots/6-arama-ve-filtre.jpg) |

## Özellikler

- **Ana sayfa:** Banner, ürün arama, kategori filtreleri ve `GridView` ile ürün kartları
- **Ürün detayı:** Görsel, fiyat, açıklama ve teknik özellikler
- **Sayfa geçişleri:** `Navigator` ve Named Routes; ürün bilgisi detay sayfasına **Route Arguments** ile taşınır
- **Sepet:** Ürün ekleme, adet artırma/azaltma, ürün kaldırma, toplam tutar ve sipariş tamamlama (simülasyon)
- **State yönetimi:** `ChangeNotifier` + `InheritedNotifier` ile sepet durumunun tüm sayfalarda güncellenmesi
- **Veri modeli:** `Product` sınıfı, `fromJson` / `toJson` metotları
- **Asset yönetimi:** Banner görseli ve ürün verisi (`assets/` klasörü)
- Yükleniyor, hata ve "sonuç bulunamadı" durumları
- Ekstra paket kullanılmadı, sadece Flutter SDK (`material.dart`)

## Kullanılan Sürümler

| Araç | Sürüm |
|---|---|
| Flutter | 3.50.3 (stable) |
| Dart | 3.14.3 |

## Kurulum ve Çalıştırma

### Gereksinimler
- [Flutter SDK](https://docs.flutter.dev/get-started/install)
- Visual Studio Code (Flutter eklentisi ile) veya Android Studio
- Android Emulator veya fiziksel Android cihaz

### Adımlar

1. Projeyi indirin:
   ```bash
   git clone https://github.com/kevseragdas/TNC-Group-Staj.git
   cd TNC-Group-Staj/mobil
   ```

2. Bağımlılıkları yükleyin:
   ```bash
   flutter pub get
   ```

3. Emülatörü başlatın veya cihazınızı bağlayın, ardından uygulamayı çalıştırın:
   ```bash
   flutter run
   ```

Testleri çalıştırmak için:
```bash
flutter test
```

## Proje Yapısı

```
mobil/
├── assets/
│   ├── data/products.json      Ürün verileri (JSON simülasyonu)
│   └── images/banner.png       Ana sayfa banner görseli
├── lib/
│   ├── app/
│   │   ├── routes.dart         Named route tanımları
│   │   └── theme.dart          Uygulama teması ve renkler
│   ├── models/
│   │   ├── product.dart        Ürün modeli (fromJson / toJson)
│   │   └── cart_item.dart      Sepet öğesi modeli
│   ├── services/
│   │   ├── product_service.dart  JSON verisini okuyan servis
│   │   └── cart_controller.dart  Sepet state yönetimi
│   ├── screens/
│   │   ├── home_screen.dart
│   │   ├── product_detail_screen.dart
│   │   └── cart_screen.dart
│   ├── widgets/
│   │   ├── product_card.dart
│   │   ├── product_image.dart
│   │   ├── promo_banner.dart
│   │   ├── category_chips.dart
│   │   ├── cart_icon_button.dart
│   │   └── spec_chip.dart
│   └── main.dart
├── test/widget_test.dart       Model ve sepet testleri
└── pubspec.yaml
```

## Veri Kaynağı

Ürün verileri eğitim amaçlı [WANTAPI](https://wantapi.com/products.php) demo verisinden alınarak `assets/data/products.json` dosyasına kaydedilmiştir. Ürün görselleri aynı kaynaktan internet üzerinden yüklenir. Veriler gerçek bir e-ticaret altyapısını temsil etmez.
