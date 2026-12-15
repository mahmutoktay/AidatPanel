import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';

import 'package:aidatpanel/core/network/auth_image_cache.dart';

void main() {
  setUp(AuthImageCache.clear);

  test('put/get değeri döndürür, olmayan anahtar null', () {
    AuthImageCache.put('/a', Uint8List.fromList([1]));
    expect(AuthImageCache.get('/a'), [1]);
    expect(AuthImageCache.get('/yok'), isNull);
  });

  test('LRU: sınır aşılınca en eski, en son kullanılan korunur', () {
    for (var i = 0; i < AuthImageCache.maxEntries; i++) {
      AuthImageCache.put('/$i', Uint8List.fromList([i]));
    }
    AuthImageCache.get('/0'); // /0 yeniden kullanıldı
    AuthImageCache.put('/yeni', Uint8List.fromList([9]));

    expect(AuthImageCache.get('/0'), isNotNull);
    expect(AuthImageCache.get('/1'), isNull); // en eski atıldı
    expect(AuthImageCache.get('/yeni'), isNotNull);
  });
}
