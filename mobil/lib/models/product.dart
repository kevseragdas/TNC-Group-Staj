class Product {
  final int id;
  final String name;
  final String tagline;
  final String description;
  final double price;
  final String currency;
  final String imageUrl;
  final Map<String, String> specs;

  const Product({
    required this.id,
    required this.name,
    required this.tagline,
    required this.description,
    required this.price,
    required this.currency,
    required this.imageUrl,
    required this.specs,
  });

  factory Product.fromJson(Map<String, dynamic> json) {
    final rawSpecs = json['specs'] as Map<String, dynamic>? ?? {};

    return Product(
      id: json['id'] as int,
      name: json['name'] as String,
      tagline: json['tagline'] as String? ?? '',
      description: json['description'] as String? ?? '',
      price: parsePrice(json['price']),
      currency: json['currency'] as String? ?? 'USD',
      imageUrl: json['image'] as String? ?? '',
      specs: rawSpecs.map((key, value) => MapEntry(key, value.toString())),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'tagline': tagline,
      'description': description,
      'price': formattedPrice,
      'currency': currency,
      'image': imageUrl,
      'specs': specs,
    };
  }

  String get formattedPrice => formatPrice(price);

  String get category {
    if (name.startsWith('iPhone')) return 'iPhone';
    if (name.startsWith('Mac') || name.startsWith('iMac')) return 'Mac';
    if (name.startsWith('iPad')) return 'iPad';
    if (name.contains('Watch')) return 'Watch';
    if (name.startsWith('AirPods') || name.startsWith('HomePod')) return 'Ses';
    return 'Diğer';
  }

  static double parsePrice(dynamic value) {
    if (value is num) return value.toDouble();
    final cleaned = value.toString().replaceAll(RegExp(r'[^0-9.]'), '');
    return double.tryParse(cleaned) ?? 0;
  }

  static String formatPrice(double value) {
    final parts = value.toStringAsFixed(value % 1 == 0 ? 0 : 2).split('.');
    final digits = parts.first;
    final buffer = StringBuffer();

    for (var i = 0; i < digits.length; i++) {
      if (i > 0 && (digits.length - i) % 3 == 0) buffer.write(',');
      buffer.write(digits[i]);
    }

    final decimals = parts.length > 1 ? '.${parts[1]}' : '';
    return '\$$buffer$decimals';
  }
}
