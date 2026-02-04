using Sportswear.Application.DTOs.Products;
using Sportswear.Application.DTOs.Common;

namespace Sportswear.Application.Interfaces;

public interface IProductService
{
    Task<PagedResult<ProductDto>> GetAllAsync(
        string? search, 
        string? category, 
        decimal? minPrice, 
        decimal? maxPrice,
        string? brand,
        string? gender,
        string? color,
        string? size,
        string? sortBy,
        int page = 1,
        int pageSize = 10
    );
    Task<ProductDto?> GetByIdAsync(Guid id);
    Task<ProductDto> CreateAsync(CreateProductRequest request);
}
