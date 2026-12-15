import 'dart:collection';
import 'dart:typed_data';

import 'package:dio/dio.dart';

import 'dio_client.dart';

/// Oturum süresince bellekte tutulan, erişim kontrollü görseller için küçük LRU.
/// Anahtar API yoludur; avatar dosya adı ve talep eki `?v=` değeri her yüklemede
/// değiştiği için bayat görsel gösterilmez.
class AuthImageCache {
  AuthImageCache._();

  static const int maxEntries = 60;
  static final LinkedHashMap<String, Uint8List> _entries =
      LinkedHashMap<String, Uint8List>();

  static Uint8List? get(String key) {
    final value = _entries.remove(key);
    if (value != null) _entries[key] = value; // en son kullanılan sona
    return value;
  }

  static void put(String key, Uint8List bytes) {
    _entries.remove(key);
    _entries[key] = bytes;
    while (_entries.length > maxEntries) {
      _entries.remove(_entries.keys.first);
    }
  }

  static void clear() => _entries.clear();

  static Future<Uint8List> fetch(DioClient dio, String path) async {
    final cached = get(path);
    if (cached != null) return cached;
    final response = await dio.get<List<int>>(
      path,
      options: Options(responseType: ResponseType.bytes),
    );
    final data = response.data;
    if (data == null || data.isEmpty) {
      throw StateError('empty image response');
    }
    final bytes = Uint8List.fromList(data);
    put(path, bytes);
    return bytes;
  }
}
