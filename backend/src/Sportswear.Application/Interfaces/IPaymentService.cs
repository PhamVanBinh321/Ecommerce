using Sportswear.Application.DTOs.Payments;
using Sportswear.Domain.Enums;

namespace Sportswear.Application.Interfaces;

public interface IPaymentService
{
    Task<PaymentDto?> GetPaymentByIdAsync(Guid paymentId);
    Task<PaymentDto?> GetPaymentByInvoiceNumberAsync(string invoiceNumber);
    Task UpdatePaymentStatusAsync(Guid paymentId, PaymentStatus status, string? transactionId = null);
}
