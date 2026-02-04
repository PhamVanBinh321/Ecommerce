using System.Text.Json.Serialization;
using Sportswear.Domain.Enums;

namespace Sportswear.Application.DTOs.Payments;

public record PaymentDto(
    Guid Id,
    Guid OrderId,
    decimal Amount,
    string Currency,
    [property: JsonConverter(typeof(JsonStringEnumConverter))] PaymentMethod PaymentMethod,
    [property: JsonConverter(typeof(JsonStringEnumConverter))] PaymentStatus PaymentStatus,
    string? TransactionId,
    DateTime CreatedAt,
    DateTime? CompletedAt
);

public record InitiatePaymentResponse(
    Guid OrderId,
    string? CheckoutUrl,
    PaymentMethod PaymentMethod,
    Dictionary<string, string>? FormFields = null
);
