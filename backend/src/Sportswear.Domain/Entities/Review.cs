using Sportswear.Domain.Common;

namespace Sportswear.Domain.Entities;

public class Review : BaseEntity
{
    public string UserId { get; set; } = string.Empty;
    public User? User { get; set; }

    public Guid ProductId { get; set; }
    public Product? Product { get; set; }

    public int Rating { get; set; } // 1-5
    public string Comment { get; set; } = string.Empty;
}
