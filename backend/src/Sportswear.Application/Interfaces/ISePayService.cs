using Sportswear.Application.DTOs.Payments.SePay;
using Sportswear.Domain.Entities;

namespace Sportswear.Application.Interfaces;

public interface ISePayService
{
    Task<SePayInitResponse> InitiatePaymentAsync(Order order, string successUrl, string errorUrl, string cancelUrl);
    bool VerifySignature(SePayCallbackRequest request);
    string GenerateSignature(Dictionary<string, string> fields);
}
