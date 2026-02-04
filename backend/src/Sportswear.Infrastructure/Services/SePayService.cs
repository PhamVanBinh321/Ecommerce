using System.Security.Cryptography;
using System.Text;
using Microsoft.Extensions.Configuration;
using Sportswear.Application.DTOs.Payments.SePay;
using Sportswear.Application.Interfaces;
using Sportswear.Domain.Entities;

namespace Sportswear.Infrastructure.Services;

public class SePayService : ISePayService
{
    private readonly IConfiguration _configuration;
    private readonly string _merchantId;
    private readonly string _secretKey;
    private readonly string _checkoutUrl;

    public SePayService(IConfiguration configuration)
    {
        _configuration = configuration;
        _merchantId = _configuration["SePay:MerchantId"] ?? throw new InvalidOperationException("SePay MerchantId not configured");
        _secretKey = _configuration["SePay:SecretKey"] ?? throw new InvalidOperationException("SePay SecretKey not configured");
        _checkoutUrl = _configuration["SePay:CheckoutUrl"] ?? "https://pay-sandbox.sepay.vn/v1/checkout/init";
    }

    public async Task<SePayInitResponse> InitiatePaymentAsync(Order order, string successUrl, string errorUrl, string cancelUrl)
    {
        if (order.Payment == null)
            throw new InvalidOperationException("Order must have a payment associated");

        var fields = new Dictionary<string, string>
        {
            ["merchant"] = _merchantId,
            ["currency"] = order.Payment.Currency,
            ["order_amount"] = ((int)order.TotalAmount).ToString(), // Convert to integer for VND
            ["operation"] = "PURCHASE",
            ["order_description"] = $"Payment for order #{order.Id}",
            ["order_invoice_number"] = order.Payment.SePayOrderInvoiceNumber ?? $"INV_{DateTimeOffset.UtcNow.ToUnixTimeSeconds()}",
            ["customer_id"] = order.UserId,
            ["success_url"] = successUrl,
            ["error_url"] = errorUrl,
            ["cancel_url"] = cancelUrl
        };

        var signature = GenerateSignature(fields);
        fields["signature"] = signature;

        return await Task.FromResult(new SePayInitResponse
        {
            CheckoutUrl = _checkoutUrl,
            OrderInvoiceNumber = fields["order_invoice_number"],
            FormFields = fields // Return all fields including signature for form submission
        });
    }

    public bool VerifySignature(SePayCallbackRequest request)
    {
        var fields = new Dictionary<string, string>
        {
            ["merchant"] = request.Merchant,
            ["transaction_id"] = request.TransactionId,
            ["order_invoice_number"] = request.OrderInvoiceNumber,
            ["amount"] = request.Amount,
            ["currency"] = request.Currency,
            ["status"] = request.Status
        };

        var expectedSignature = GenerateSignature(fields);
        return expectedSignature == request.Signature;
    }

    public string GenerateSignature(Dictionary<string, string> fields)
    {
        // Define the signed fields in the correct order as per SePay documentation
        var signedFieldNames = new[]
        {
            "merchant", "operation", "payment_method", "order_amount", "currency",
            "order_invoice_number", "order_description", "customer_id",
            "success_url", "error_url", "cancel_url",
            // For callback verification
            "transaction_id", "amount", "status"
        };

        var signedPairs = new List<string>();

        foreach (var fieldName in signedFieldNames)
        {
            if (fields.ContainsKey(fieldName) && !string.IsNullOrEmpty(fields[fieldName]))
            {
                signedPairs.Add($"{fieldName}={fields[fieldName]}");
            }
        }

        var dataToSign = string.Join(",", signedPairs);
        
        using var hmac = new HMACSHA256(Encoding.UTF8.GetBytes(_secretKey));
        var hashBytes = hmac.ComputeHash(Encoding.UTF8.GetBytes(dataToSign));
        return Convert.ToBase64String(hashBytes);
    }
}
