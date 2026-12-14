import 'package:flutter/material.dart';

import '../app/theme.dart';
import '../models/cart_item.dart';
import '../models/product.dart';
import '../services/cart_controller.dart';
import '../widgets/product_image.dart';

class CartScreen extends StatelessWidget {
  const CartScreen({super.key});

  Future<void> _checkout(BuildContext context, CartController cart) async {
    final total = Product.formatPrice(cart.totalPrice);

    await showDialog<void>(
      context: context,
      builder: (dialogContext) => AlertDialog(
        icon: const Icon(Icons.check_circle_rounded, color: Colors.green, size: 48),
        title: const Text('Siparişin Alındı'),
        content: Text(
          '${cart.itemCount} ürün için $total tutarındaki siparişin oluşturuldu. '
          'Bu bir simülasyondur, gerçek ödeme alınmaz.',
          textAlign: TextAlign.center,
        ),
        actions: [
          FilledButton(
            onPressed: () => Navigator.pop(dialogContext),
            child: const Text('Tamam'),
          ),
        ],
      ),
    );

    cart.clear();
  }

  @override
  Widget build(BuildContext context) {
    final cart = CartScope.of(context);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Sepetim'),
        actions: [
          if (!cart.isEmpty)
            TextButton(
              onPressed: cart.clear,
              child: const Text('Temizle'),
            ),
          const SizedBox(width: 8),
        ],
      ),
      body: cart.isEmpty
          ? const _EmptyCartView()
          : ListView.separated(
              padding: const EdgeInsets.fromLTRB(20, 8, 20, 20),
              itemCount: cart.items.length,
              separatorBuilder: (_, _) => const Divider(height: 24, color: AppColors.border),
              itemBuilder: (context, index) => _CartItemTile(item: cart.items[index]),
            ),
      bottomNavigationBar: SafeArea(
        child: Padding(
          padding: const EdgeInsets.fromLTRB(20, 8, 20, 16),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Container(
                padding: const EdgeInsets.all(14),
                decoration: BoxDecoration(
                  color: AppColors.surface,
                  borderRadius: BorderRadius.circular(12),
                ),
                child: Row(
                  children: [
                    const Icon(Icons.info_outline, size: 18, color: AppColors.textMuted),
                    const SizedBox(width: 8),
                    const Expanded(
                      child: Text(
                        'Toplam Tutar',
                        style: TextStyle(color: AppColors.textMuted),
                      ),
                    ),
                    Text(
                      Product.formatPrice(cart.totalPrice),
                      style: const TextStyle(
                        fontWeight: FontWeight.w800,
                        fontSize: 18,
                        color: AppColors.dark,
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 12),
              FilledButton(
                onPressed: cart.isEmpty ? null : () => _checkout(context, cart),
                child: const Text('Siparişi Tamamla'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _CartItemTile extends StatelessWidget {
  final CartItem item;

  const _CartItemTile({required this.item});

  @override
  Widget build(BuildContext context) {
    final cart = CartScope.of(context);
    final product = item.product;

    return Row(
      children: [
        Container(
          width: 72,
          height: 72,
          clipBehavior: Clip.antiAlias,
          decoration: BoxDecoration(
            color: AppColors.surface,
            borderRadius: BorderRadius.circular(14),
          ),
          child: ProductImage(url: product.imageUrl),
        ),
        const SizedBox(width: 14),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                product.name,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(fontWeight: FontWeight.w700, color: AppColors.dark),
              ),
              const SizedBox(height: 2),
              Text(
                product.tagline,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(fontSize: 12, color: AppColors.textMuted),
              ),
              const SizedBox(height: 6),
              Text(
                Product.formatPrice(item.totalPrice),
                style: const TextStyle(fontWeight: FontWeight.w700, color: AppColors.primary),
              ),
            ],
          ),
        ),
        Column(
          children: [
            Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                _QuantityButton(icon: Icons.remove, onPressed: () => cart.decrease(product)),
                SizedBox(
                  width: 28,
                  child: Text(
                    '${item.quantity}',
                    textAlign: TextAlign.center,
                    style: const TextStyle(fontWeight: FontWeight.w700),
                  ),
                ),
                _QuantityButton(icon: Icons.add, onPressed: () => cart.add(product)),
              ],
            ),
            TextButton(
              onPressed: () => cart.remove(product),
              style: TextButton.styleFrom(
                foregroundColor: Colors.red.shade400,
                visualDensity: VisualDensity.compact,
              ),
              child: const Text('Kaldır'),
            ),
          ],
        ),
      ],
    );
  }
}

class _QuantityButton extends StatelessWidget {
  final IconData icon;
  final VoidCallback onPressed;

  const _QuantityButton({required this.icon, required this.onPressed});

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: 30,
      height: 30,
      child: IconButton.outlined(
        onPressed: onPressed,
        padding: EdgeInsets.zero,
        iconSize: 16,
        style: IconButton.styleFrom(side: const BorderSide(color: AppColors.border)),
        icon: Icon(icon),
      ),
    );
  }
}

class _EmptyCartView extends StatelessWidget {
  const _EmptyCartView();

  @override
  Widget build(BuildContext context) {
    return const Center(
      child: Padding(
        padding: EdgeInsets.all(32),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(Icons.shopping_cart_outlined, size: 64, color: AppColors.textMuted),
            SizedBox(height: 16),
            Text(
              'Sepetin boş',
              style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700, color: AppColors.dark),
            ),
            SizedBox(height: 4),
            Text(
              'Alışverişe başlamak için ürün ekleyebilirsin.',
              textAlign: TextAlign.center,
              style: TextStyle(color: AppColors.textMuted),
            ),
          ],
        ),
      ),
    );
  }
}
