using System; // Required for StringComparison
using Mapster;
using Microsoft.EntityFrameworkCore;
using Sportswear.Application.DTOs.Products;
using Sportswear.Application.DTOs.Common;
using Sportswear.Application.Interfaces;
using Sportswear.Domain.Entities;
using Sportswear.Infrastructure.Persistence;

namespace Sportswear.Infrastructure.Services;

public class ProductService : IProductService
{
    private readonly AppDbContext _context;

    public ProductService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<PagedResult<ProductDto>> GetAllAsync(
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
        int pageSize = 10)
    {
        var query = _context.Products.Include(p => p.Category).AsQueryable();

        // 1. Filtering
        if (!string.IsNullOrWhiteSpace(search))
        {
            var searchLower = search.ToLower();
            query = query.Where(p => p.Name.ToLower().Contains(searchLower) || (p.Brand != null && p.Brand.ToLower().Contains(searchLower)));
        }

        if (!string.IsNullOrWhiteSpace(category))
        {
            query = query.Where(p => p.Category != null && (p.Category.Name == category || p.Category.Slug == category));
        }

        if (minPrice.HasValue)
        {
            query = query.Where(p => p.Price >= minPrice.Value);
        }

        if (maxPrice.HasValue)
        {
            query = query.Where(p => p.Price <= maxPrice.Value);
        }

        if (!string.IsNullOrWhiteSpace(brand))
        {
            query = query.Where(p => p.Brand == brand);
        }

        if (!string.IsNullOrWhiteSpace(gender))
        {
            query = query.Where(p => p.Gender == gender);
        }
        
        if (!string.IsNullOrWhiteSpace(color))
        {
            // Assuming EF Core 8 Primitive Collection support or JSON translation
            query = query.Where(p => p.Colors.Contains(color));
        }
        
        if (!string.IsNullOrWhiteSpace(size))
        {
             query = query.Where(p => p.Sizes.Contains(size));
        }
        
        // 2. Sorting
        query = sortBy switch
        {
            "price-asc" => query.OrderBy(p => p.Price),
            "price-desc" => query.OrderByDescending(p => p.Price),
            "newest" => query.OrderByDescending(p => p.CreatedAt),
            "rating" => query.OrderByDescending(p => p.Rating),
            _ => query.OrderByDescending(p => p.CreatedAt) // Default
        };

        // 3. Pagination
        var totalCount = await query.CountAsync();

        var products = await query
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();
            
        // Map to DTO
        var items = products.Select(p => new ProductDto(
            p.Id,
            p.Name,
            p.Description,
            p.Price,
            p.OriginalPrice,
            p.ImageUrl,
            p.Category?.Name ?? "Uncategorized",
            p.Rating,
            p.ReviewsCount,
            p.Brand,
            p.Gender,
            p.Colors ?? new List<string>(),
            p.Sizes ?? new List<string>(),
            p.Badges ?? new List<string>()
        )).ToList();

        return new PagedResult<ProductDto>(items, totalCount, page, pageSize);
    }

    public async Task<ProductDto?> GetByIdAsync(Guid id)
    {
        var p = await _context.Products.Include(p => p.Category).FirstOrDefaultAsync(x => x.Id == id);
        if (p == null) return null;

        return new ProductDto(
            p.Id,
            p.Name,
            p.Description,
            p.Price,
            p.OriginalPrice,
            p.ImageUrl,
            p.Category?.Name ?? "Uncategorized",
            p.Rating,
            p.ReviewsCount,
            p.Brand,
            p.Gender,
            p.Colors ?? new List<string>(),
            p.Sizes ?? new List<string>(),
            p.Badges ?? new List<string>()
        );
    }

    public async Task<ProductDto> CreateAsync(CreateProductRequest request)
    {
        var product = new Product
        {
            Name = request.Name,
            Description = request.Description,
            Price = request.Price,
            OriginalPrice = request.OriginalPrice,
            ImageUrl = request.ImageUrl,
            CategoryId = request.CategoryId,
            Brand = request.Brand,
            Gender = request.Gender,
            Colors = request.Colors,
            Sizes = request.Sizes,
            Badges = request.Badges
        };

        _context.Products.Add(product);
        await _context.SaveChangesAsync();

        return await GetByIdAsync(product.Id) ?? throw new Exception("Failed to retrieve created product");
    }
}
