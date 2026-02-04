namespace Sportswear.Application.Events;

public record OrderCreatedEvent(string Email, string OrderId, decimal TotalAmount);
