namespace Sportswear.Application.Interfaces;

public interface IEmailService
{
    Task SendOrderConfirmationAsync(string email, string orderId, decimal amount);
}
