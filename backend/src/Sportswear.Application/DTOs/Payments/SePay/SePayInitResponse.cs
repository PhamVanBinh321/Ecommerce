namespace Sportswear.Application.DTOs.Payments.SePay;

public class SePayInitResponse
{
    public string CheckoutUrl { get; set; } = string.Empty;
    public string OrderInvoiceNumber { get; set; } = string.Empty;
    public Dictionary<string, string> FormFields { get; set; } = new();
}
