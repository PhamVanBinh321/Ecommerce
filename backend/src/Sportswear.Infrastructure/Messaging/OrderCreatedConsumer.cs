using MassTransit;
using Sportswear.Application.Events;
using Sportswear.Application.Interfaces;

namespace Sportswear.Infrastructure.Messaging;

public class OrderCreatedConsumer : IConsumer<OrderCreatedEvent>
{
    private readonly IEmailService _emailService;

    public OrderCreatedConsumer(IEmailService emailService)
    {
        _emailService = emailService;
    }

    // public OrderCreatedConsumer()
    // {
    // }

    public async Task Consume(ConsumeContext<OrderCreatedEvent> context)
    {
        var message = context.Message;
        await _emailService.SendOrderConfirmationAsync(message.Email, message.OrderId, message.TotalAmount);
    }
}
