class ApiException implements Exception {
  final String message;
  final int? statusCode;
  final Object? originalException;

  /// Sunucu JSON gövdesi (`success`, `message`, `data`) — 409 duplicate vb.
  final Map<String, dynamic>? responseData;

  /// `true`: [message] zaten kullanıcıya gösterilecek (çevrilmiş) metindir;
  /// `mapApiUserMessage` yeniden eşleştirmez (çift eşleştirme yanlış metin üretiyordu).
  final bool userFacing;

  ApiException({
    required this.message,
    this.statusCode,
    this.originalException,
    this.responseData,
    this.userFacing = false,
  });

  @override
  String toString() => message;
}

class NetworkException extends ApiException {
  NetworkException({super.message = 'network_error'});
}

class UnauthorizedException extends ApiException {
  UnauthorizedException({super.message = 'unauthorized', super.responseData})
    : super(statusCode: 401);
}

class NotFoundException extends ApiException {
  NotFoundException({super.message = 'not_found', super.responseData})
    : super(statusCode: 404);
}

class ServerException extends ApiException {
  ServerException({
    super.message = 'server_error',
    super.responseData,
    int? statusCode,
  }) : super(statusCode: statusCode ?? 500);
}

class ValidationException extends ApiException {
  ValidationException({super.message = 'validation_error', super.responseData})
    : super(statusCode: 422);
}
