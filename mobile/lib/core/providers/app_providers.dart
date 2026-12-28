import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../network/dio_client.dart';
import '../storage/secure_storage.dart';

/// Sunucu oturumu reddedince (refresh 401/403) artan sayaç.
/// `main.dart` dinler ve kullanıcıyı giriş ekranına döndürür [UX-42].
class SessionExpiredSignal extends Notifier<int> {
  @override
  int build() => 0;

  void emit() => state++;
}

final sessionExpiredSignalProvider =
    NotifierProvider<SessionExpiredSignal, int>(SessionExpiredSignal.new);

final secureStorageProvider = Provider((ref) => SecureStorage());

final dioClientProvider = Provider((ref) {
  return DioClient(
    secureStorage: ref.watch(secureStorageProvider),
    onSessionExpiredGetter: () =>
        ref.read(sessionExpiredSignalProvider.notifier).emit,
  );
});
