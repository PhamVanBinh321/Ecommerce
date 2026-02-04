using System.Text.Json.Serialization;
using Sportswear.Domain.Enums;
using Sportswear.Application.DTOs.Payments;

namespace Sportswear.Application.DTOs.Orders;

public record OrderItemDto(
    Guid ProductId,
    string ProductName,
    decimal Price,
    int Quantity,
    string Size,
    string Color,
    string ImageUrl
);

public record OrderDto(
    Guid Id,
    DateTime OrderDate,
    decimal TotalAmount,
    [property: JsonConverter(typeof(JsonStringEnumConverter))] OrderStatus Status,
    string ShippingAddress,
    string PhoneNumber,
    List<OrderItemDto> Items,
    PaymentDto? Payment
);


public record CreateOrderItemRequest(
    Guid ProductId,
    int Quantity,
    string Size,
    string Color
);

public record CreateOrderRequest(
    string ShippingAddress,
    string PhoneNumber,
    List<CreateOrderItemRequest> Items,
    Sportswear.Domain.Enums.PaymentMethod PaymentMethod = Sportswear.Domain.Enums.PaymentMethod.Cash
);

