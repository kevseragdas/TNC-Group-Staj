import 'package:flutter/material.dart';

import '../app/routes.dart';
import '../app/theme.dart';
import '../services/cart_controller.dart';

class CartIconButton extends StatelessWidget {
  const CartIconButton({super.key});

  @override
  Widget build(BuildContext context) {
    final count = CartScope.of(context).itemCount;

    return IconButton(
      tooltip: 'Sepet',
      onPressed: () {
        ScaffoldMessenger.of(context).hideCurrentSnackBar();
        Navigator.pushNamed(context, AppRoutes.cart);
      },
      icon: Badge(
        isLabelVisible: count > 0,
        label: Text('$count'),
        backgroundColor: AppColors.primary,
        child: const Icon(Icons.shopping_bag_outlined, size: 26),
      ),
    );
  }
}
