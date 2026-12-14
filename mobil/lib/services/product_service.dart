import 'dart:convert';

import 'package:flutter/services.dart';

import '../models/product.dart';

class ProductService {
  static const String _dataPath = 'assets/data/products.json';

  Future<List<Product>> fetchProducts() async {
    final response = await rootBundle.loadString(_dataPath);
    await Future.delayed(const Duration(milliseconds: 400));

    final decoded = jsonDecode(response) as Map<String, dynamic>;
    final items = decoded['data'] as List<dynamic>;

    return items
        .map((item) => Product.fromJson(item as Map<String, dynamic>))
        .toList();
  }
}
