using Sportswear.Application.DTOs.Products;

namespace Sportswear.Application.DTOs.Wishlist;

public class WishlistDto
{
    public string Id { get; set; }
    public string ProductId { get; set; }
    public ProductDto Product { get; set; }
    public DateTime AddedAt { get; set; }
}
