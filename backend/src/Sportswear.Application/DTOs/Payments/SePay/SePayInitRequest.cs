using System.ComponentModel.DataAnnotations;

namespace Sportswear.Application.DTOs.Payments.SePay;

public record SePayInitRequest
{
    [Required]
    public string Merchant { get; set; } = string.Empty;
    
    [Required]
    public string Currency { get; set; } = "VND";
    
    [Required]
    public string OrderAmount { get; set; } = string.Empty;
    
    [Required]
    public string Operation { get; set; } = "PURCHASE";
    
    [Required]
    public string OrderDescription { get; set; } = string.Empty;
    
    [Required]
    public string OrderInvoiceNumber { get; set; } = string.Empty;
    
    [Required]
    public string CustomerId { get; set; } = string.Empty;
    
    [Required]
    public string SuccessUrl { get; set; } = string.Empty;
    
    [Required]
    public string ErrorUrl { get; set; } = string.Empty;
    
    [Required]
    public string CancelUrl { get; set; } = string.Empty;
    
    public string Signature { get; set; } = string.Empty;
}
