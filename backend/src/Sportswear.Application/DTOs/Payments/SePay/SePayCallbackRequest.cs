namespace Sportswear.Application.DTOs.Payments.SePay;

public record SePayCallbackRequest
{
    public string Merchant { get; set; } = string.Empty;
    public string TransactionId { get; set; } = string.Empty;
    public string OrderInvoiceNumber { get; set; } = string.Empty;
    public string Amount { get; set; } = string.Empty;
    public string Currency { get; set; } = string.Empty;
    public string Status { get; set; } = string.Empty;
    public string Signature { get; set; } = string.Empty;
    public string? PaymentMethod { get; set; }
    public string? OrderDescription { get; set; }
    public string? CustomerId { get; set; }
}
