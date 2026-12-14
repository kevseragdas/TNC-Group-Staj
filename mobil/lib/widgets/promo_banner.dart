import 'package:flutter/material.dart';

class PromoBanner extends StatelessWidget {
  const PromoBanner({super.key});

  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      borderRadius: BorderRadius.circular(18),
      child: AspectRatio(
        aspectRatio: 1200 / 480,
        child: Image.asset('assets/images/banner.png', fit: BoxFit.cover),
      ),
    );
  }
}
