using Sportswear.Domain.Common;

namespace Sportswear.Domain.Entities;

public class Product : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public decimal Price { get; set; }
    public decimal? OriginalPrice { get; set; }
    public string ImageUrl { get; set; } = string.Empty;
    public double Rating { get; set; } = 5.0;
    public int ReviewsCount { get; set; } = 0;
    public string? Brand { get; set; }
    public string Gender { get; set; } = "Unisex"; // Men, Women, Kids, Unisex
    
    // Relationships
    public Guid CategoryId { get; set; }
    public Category? Category { get; set; }

    // Storing Lists as JSON/String for simplicity in Monolith. 
    // In a larger app, these would be separate tables (ProductColors, ProductSizes).
    public List<string> Colors { get; set; } = new(); 
    public List<string> Sizes { get; set; } = new();
    public List<string> Badges { get; set; } = new();
}
