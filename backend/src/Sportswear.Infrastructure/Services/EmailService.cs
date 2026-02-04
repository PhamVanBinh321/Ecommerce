using MailKit.Net.Smtp;
using MailKit.Security;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using MimeKit;
using Sportswear.Application.Interfaces;

namespace Sportswear.Infrastructure.Services;

public class EmailService : IEmailService
{
    private readonly IConfiguration _configuration;
    private readonly ILogger<EmailService> _logger;

    public EmailService(IConfiguration configuration, ILogger<EmailService> logger)
    {
        _configuration = configuration;
        _logger = logger;
    }

    public async Task SendOrderConfirmationAsync(string email, string orderId, decimal amount)
    {
        try
        {
            var emailMessage = new MimeMessage();
            var fromEmail = _configuration["SmtpSettings:User"] ?? "no-reply@sportswear.com";
            emailMessage.From.Add(new MailboxAddress("Sportswear Store", fromEmail));
            emailMessage.To.Add(new MailboxAddress("", email));
            emailMessage.Subject = $"Order Confirmation - {orderId}";

            var bodyBuilder = new BodyBuilder
            {
                HtmlBody = $@"
                    <h1>Order Confirmation</h1>
                    <p>Thank you for your order!</p>
                    <p><strong>Order ID:</strong> {orderId}</p>
                    <p><strong>Total Amount:</strong> {amount:C}</p>
                    <p>We will process it shortly.</p>"
            };

            emailMessage.Body = bodyBuilder.ToMessageBody();

            using var client = new SmtpClient();
            var host = _configuration["SmtpSettings:Host"];
            var port = int.Parse(_configuration["SmtpSettings:Port"] ?? "587");
            var user = _configuration["SmtpSettings:User"];
            var pass = _configuration["SmtpSettings:Password"];

            if (string.IsNullOrEmpty(host))
            {
                _logger.LogWarning("SMTP Host is not configured. Skipping email send.");
                return;
            }

            await client.ConnectAsync(host, port, SecureSocketOptions.StartTls);
            if (!string.IsNullOrEmpty(user) && !string.IsNullOrEmpty(pass))
            {
                await client.AuthenticateAsync(user, pass);
            }
            
            await client.SendAsync(emailMessage);
            await client.DisconnectAsync(true);
            
            _logger.LogInformation($"Order confirmation email sent to {email}");
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, $"Failed to send email to {email}");
            // Don't throw, we don't want to break the consumer loop or order flow if email fails
        }
    }
}
