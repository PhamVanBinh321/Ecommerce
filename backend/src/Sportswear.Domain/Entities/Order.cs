using Sportswear.Domain.Common;
using Sportswear.Domain.Enums;

namespace Sportswear.Domain.Entities;

public class Order : BaseEntity
{
    public string UserId { get; set; } = string.Empty;
    public User? User { get; set; }

    public DateTime OrderDate { get; set; } = DateTime.UtcNow;
    public decimal TotalAmount { get; set; }
    public OrderStatus Status { get; set; } = OrderStatus.Pending;
    
    public string ShippingAddress { get; set; } = string.Empty;
    public string PhoneNumber { get; set; } = string.Empty;
    
    public Guid? PaymentId { get; set; }
    public Payment? Payment { get; set; }

    public List<OrderItem> OrderItems { get; set; } = new();
}
