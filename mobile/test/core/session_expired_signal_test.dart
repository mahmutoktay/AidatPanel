import 'dart:convert';
import 'dart:typed_data';

import 'package:dio/dio.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:aidatpanel/core/network/token_refresh_service.dart';
import 'package:aidatpanel/core/providers/app_providers.dart';
import 'package:aidatpanel/core/storage/secure_storage.dart';

class _FakeStorage extends SecureStorage {
  String? refreshToken = 'eski-refresh';

  @override
  Future<String?> getRefreshToken() async => refreshToken;

  @override
  Future<void> clearAuth() async => refreshToken = null;
}

class _FakeAdapter implements HttpClientAdapter {
  _FakeAdapter(this.statusCode);

  /// null: bağlantı hatası.
  final int? statusCode;

  @override
  Future<ResponseBody> fetch(
    RequestOptions options,
    Stream<Uint8List>? requestStream,
    Future<void>? cancelFuture,
  ) async {
    final code = statusCode;
    if (code == null) {
      throw DioException.connectionError(
        requestOptions: options,
        reason: 'ağ yok',
      );
    }
    return ResponseBody.fromString(
      jsonEncode({'success': false, 'message': 'x', 'data': null}),
      code,
      headers: {
        Headers.contentTypeHeader: [Headers.jsonContentType],
      },
    );
  }

  @override
  void close({bool force = false}) {}
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  late ProviderContainer container;
  late _FakeStorage storage;

  setUp(() {
    container = ProviderContainer();
    storage = _FakeStorage();
  });
  tearDown(() => container.dispose());

  int signal() => container.read(sessionExpiredSignalProvider);

  TokenRefreshService service(int? statusCode) => TokenRefreshService(
    refreshDio: Dio(BaseOptions(baseUrl: 'http://test.local'))
      ..httpClientAdapter = _FakeAdapter(statusCode),
    secureStorage: storage,
    onSessionExpiredGetter: () =>
        container.read(sessionExpiredSignalProvider.notifier).emit,
  );

  test('sunucu yenilemeyi reddedince sinyal tam bir kez artar', () async {
    final s = service(401);
    await Future.wait([s.refreshAndPersist(), s.refreshAndPersist()]);
    await s.refreshAndPersist(); // token silindi, yeni sinyal yok
    expect(signal(), 1);
    expect(storage.refreshToken, isNull);
  });

  test('429 ve ağ hatasında oturum korunur, sinyal artmaz', () async {
    expect(await service(429).refreshAndPersist(), isNull);
    await expectLater(
      service(null).refreshAndPersist(),
      throwsA(isA<DioException>()),
    );
    expect(signal(), 0);
    expect(storage.refreshToken, 'eski-refresh');
  });

  test('DioClient sinyale bağlı', () {
    container.read(dioClientProvider).onSessionExpiredGetter!()!.call();
    expect(signal(), 1);
  });
}
