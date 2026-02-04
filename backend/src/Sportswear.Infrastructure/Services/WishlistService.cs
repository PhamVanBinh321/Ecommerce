using Microsoft.EntityFrameworkCore;
using Sportswear.Application.DTOs.Products;
using Sportswear.Application.DTOs.Wishlist;
using Sportswear.Application.Interfaces;
using Sportswear.Domain.Entities;
using Sportswear.Infrastructure.Persistence;

namespace Sportswear.Infrastructure.Services;

public class WishlistService : IWishlistService
{
    private readonly AppDbContext _context;

    public WishlistService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<WishlistDto>> GetWishlistAsync(string userId)
    {
        var items = await _context.Wishlists
            .Include(w => w.Product)
            .ThenInclude(p => p.Category)
            .Where(w => w.UserId == userId)
            .OrderByDescending(w => w.AddedAt)
            .ToListAsync();

        return items.Select(w => new WishlistDto
        {
            Id = w.Id,
            ProductId = w.ProductId.ToString(),
            AddedAt = w.AddedAt,
            Product = new ProductDto(
                w.Product.Id,
                w.Product.Name,
                w.Product.Description,
                w.Product.Price,
                w.Product.OriginalPrice,
                w.Product.ImageUrl,
                w.Product.Category?.Name ?? "Uncategorized",
                w.Product.Rating,
                w.Product.ReviewsCount,
                w.Product.Brand,
                w.Product.Gender,
                w.Product.Colors ?? new List<string>(),
                w.Product.Sizes ?? new List<string>(),
                w.Product.Badges ?? new List<string>()
            )
        }).ToList();
    }

    public async Task<WishlistDto> AddToWishlistAsync(string userId, string productId)
    {
        if (!Guid.TryParse(productId, out var productGuid))
        {
            throw new ArgumentException("Invalid product ID");
        }

        var exists = await _context.Wishlists
            .AnyAsync(w => w.UserId == userId && w.ProductId == productGuid);

        if (exists)
        {
            throw new InvalidOperationException("Product already in wishlist");
        }

        var product = await _context.Products.Include(p => p.Category).FirstOrDefaultAsync(p => p.Id == productGuid);
        if (product == null)
        {
             throw new KeyNotFoundException("Product not found");
        }

        var item = new Wishlist
        {
            UserId = userId,
            ProductId = productGuid,
            Product = product, // EF tracking
            AddedAt = DateTime.UtcNow
        };

        _context.Wishlists.Add(item);
        await _context.SaveChangesAsync();

        return new WishlistDto
        {
            Id = item.Id,
            ProductId = item.ProductId.ToString(),
            AddedAt = item.AddedAt,
            Product = new ProductDto(
                product.Id,
                product.Name,
                product.Description,
                product.Price,
                product.OriginalPrice,
                product.ImageUrl,
                product.Category?.Name ?? "Uncategorized",
                product.Rating,
                product.ReviewsCount,
                product.Brand,
                product.Gender,
                product.Colors ?? new List<string>(),
                product.Sizes ?? new List<string>(),
                product.Badges ?? new List<string>()
            )
        };
    }

    public async Task RemoveFromWishlistAsync(string userId, string productId)
    {
         if (!Guid.TryParse(productId, out var productGuid))
        {
            throw new ArgumentException("Invalid product ID");
        }

        var item = await _context.Wishlists
            .FirstOrDefaultAsync(w => w.UserId == userId && w.ProductId == productGuid);

        if (item != null)
        {
            _context.Wishlists.Remove(item);
            await _context.SaveChangesAsync();
        }
    }
}
