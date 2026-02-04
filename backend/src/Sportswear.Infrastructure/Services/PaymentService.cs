using Microsoft.EntityFrameworkCore;
using Sportswear.Application.DTOs.Payments;
using Sportswear.Application.Interfaces;
using Sportswear.Domain.Entities;
using Sportswear.Domain.Enums;
using Sportswear.Infrastructure.Persistence;

namespace Sportswear.Infrastructure.Services;

public class PaymentService : IPaymentService
{
    private readonly AppDbContext _context;

    public PaymentService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<PaymentDto?> GetPaymentByIdAsync(Guid paymentId)
    {
        var payment = await _context.Payments.FindAsync(paymentId);
        return payment == null ? null : MapToDto(payment);
    }

    public async Task<PaymentDto?> GetPaymentByInvoiceNumberAsync(string invoiceNumber)
    {
        var payment = await _context.Payments
            .FirstOrDefaultAsync(p => p.SePayOrderInvoiceNumber == invoiceNumber);
        
        return payment == null ? null : MapToDto(payment);
    }

    public async Task UpdatePaymentStatusAsync(Guid paymentId, PaymentStatus status, string? transactionId = null)
    {
        var payment = await _context.Payments.FindAsync(paymentId);
        if (payment == null)
            throw new InvalidOperationException($"Payment with ID {paymentId} not found");

        payment.PaymentStatus = status;
        payment.UpdatedAt = DateTime.UtcNow;

        if (!string.IsNullOrEmpty(transactionId))
            payment.TransactionId = transactionId;

        if (status == PaymentStatus.Completed)
            payment.CompletedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();
    }

    private static PaymentDto MapToDto(Payment payment)
    {
        return new PaymentDto(
            payment.Id,
            payment.OrderId,
            payment.Amount,
            payment.Currency,
            payment.PaymentMethod,
            payment.PaymentStatus,
            payment.TransactionId,
            payment.CreatedAt,
            payment.CompletedAt
        );
    }
}
