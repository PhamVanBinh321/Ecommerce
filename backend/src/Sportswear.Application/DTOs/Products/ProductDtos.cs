using System.Text.Json.Serialization;

namespace Sportswear.Application.DTOs.Products;

public record ProductDto(
    Guid Id,
    string Name,
    string Description,
    decimal Price,
    decimal? OriginalPrice,
    [property: JsonPropertyName("image")] string ImageUrl,
    string Category,
    double Rating,
    [property: JsonPropertyName("reviews")] int ReviewsCount,
    string? Brand,
    string Gender,
    List<string> Colors,
    List<string> Sizes,
    List<string> Badges
);

public record CreateProductRequest(
    string Name,
    string Description,
    decimal Price,
    decimal? OriginalPrice,
    string ImageUrl,
    Guid CategoryId,
    string? Brand,
    string Gender,
    List<string> Colors,
    List<string> Sizes,
    List<string> Badges
);
