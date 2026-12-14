import 'package:flutter_test/flutter_test.dart';
import 'package:mini_katalog/models/product.dart';
import 'package:mini_katalog/services/cart_controller.dart';

void main() {
  const product = Product(
    id: 1,
    name: 'iPhone 15 Pro',
    tagline: 'Titanium.',
    description: 'Açıklama',
    price: 999,
    currency: 'USD',
    imageUrl: '',
    specs: {'chip': 'A17 Pro'},
  );

  group('Product', () {
    test('fromJson fiyatı sayıya çevirir', () {
      final parsed = Product.fromJson({
        'id': 6,
        'name': 'MacBook Pro 16"',
        'tagline': 'Mind-blowing.',
        'description': '',
        'price': r'$2,499',
        'currency': 'USD',
        'image': 'https://example.com/macbook.png',
        'specs': {'chip': 'M3 Max'},
      });

      expect(parsed.price, 2499);
      expect(parsed.formattedPrice, r'$2,499');
      expect(parsed.category, 'Mac');
      expect(parsed.specs['chip'], 'M3 Max');
    });

    test('toJson ve fromJson birbirini tutar', () {
      final copy = Product.fromJson(product.toJson());

      expect(copy.id, product.id);
      expect(copy.name, product.name);
      expect(copy.price, product.price);
    });
  });

  group('CartController', () {
    test('ürün ekleme, azaltma ve toplam hesaplama', () {
      final cart = CartController();

      cart.add(product);
      cart.add(product);
      expect(cart.itemCount, 2);
      expect(cart.totalPrice, 1998);

      cart.decrease(product);
      expect(cart.quantityOf(product), 1);

      cart.remove(product);
      expect(cart.isEmpty, isTrue);
    });
  });
}
