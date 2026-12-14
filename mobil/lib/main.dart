import 'package:flutter/material.dart';

import 'app/routes.dart';
import 'app/theme.dart';
import 'services/cart_controller.dart';

void main() {
  runApp(MiniKatalogApp(cartController: CartController()));
}

class MiniKatalogApp extends StatelessWidget {
  final CartController cartController;

  const MiniKatalogApp({super.key, required this.cartController});

  @override
  Widget build(BuildContext context) {
    return CartScope(
      controller: cartController,
      child: MaterialApp(
        title: 'Mini Katalog',
        debugShowCheckedModeBanner: false,
        theme: AppTheme.light,
        initialRoute: AppRoutes.home,
        onGenerateRoute: AppRoutes.onGenerateRoute,
      ),
    );
  }
}
