import 'dart:typed_data';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/network/auth_image_cache.dart';
import '../../core/providers/app_providers.dart';

/// Kimlik doğrulaması gerektiren (Authorization başlıklı) API görselini gösterir.
/// [path] API'ye göreli yoldur (ör. `/api/v1/me/avatars/x.jpg`) [SEC-06].
class AuthNetworkImage extends ConsumerStatefulWidget {
  final String path;
  final double? width;
  final double? height;
  final BoxFit fit;
  final WidgetBuilder? placeholderBuilder;
  final WidgetBuilder? errorBuilder;

  const AuthNetworkImage({
    super.key,
    required this.path,
    this.width,
    this.height,
    this.fit = BoxFit.cover,
    this.placeholderBuilder,
    this.errorBuilder,
  });

  @override
  ConsumerState<AuthNetworkImage> createState() => _AuthNetworkImageState();
}

class _AuthNetworkImageState extends ConsumerState<AuthNetworkImage> {
  Uint8List? _bytes;
  bool _failed = false;

  @override
  void initState() {
    super.initState();
    _bytes = AuthImageCache.get(widget.path);
    if (_bytes == null) _load();
  }

  @override
  void didUpdateWidget(covariant AuthNetworkImage oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.path == widget.path) return;
    _failed = false;
    _bytes = AuthImageCache.get(widget.path);
    if (_bytes == null) _load();
  }

  Future<void> _load() async {
    final path = widget.path;
    try {
      final bytes = await AuthImageCache.fetch(
        ref.read(dioClientProvider),
        path,
      );
      if (!mounted || widget.path != path) return;
      setState(() => _bytes = bytes);
    } catch (_) {
      if (!mounted || widget.path != path) return;
      setState(() => _failed = true);
    }
  }

  @override
  Widget build(BuildContext context) {
    final bytes = _bytes;
    if (bytes != null) {
      return Image.memory(
        bytes,
        width: widget.width,
        height: widget.height,
        fit: widget.fit,
        gaplessPlayback: true,
        errorBuilder: (context, error, stack) =>
            widget.errorBuilder?.call(context) ?? const SizedBox.shrink(),
      );
    }
    if (_failed) {
      return widget.errorBuilder?.call(context) ?? const SizedBox.shrink();
    }
    return widget.placeholderBuilder?.call(context) ??
        SizedBox(width: widget.width, height: widget.height);
  }
}
