using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Sportswear.Domain.Entities;
using Sportswear.Infrastructure.Persistence;

namespace Sportswear.Api.Controllers;

[Route("api/seed")]
[ApiController]
public class SeedController : ControllerBase
{
    private readonly AppDbContext _context;

    public SeedController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost]
    public async Task<IActionResult> SeedData()
    {
        if (await _context.Products.AnyAsync())
        {
            return Ok(new { message = "Data already exists" });
        }

        // 1. Seed Categories
        var categories = new List<Category>
        {
            new Category { Name = "Running", Slug = "running" },
            new Category { Name = "Basketball", Slug = "basketball" },
            new Category { Name = "Training", Slug = "training" },
            new Category { Name = "Lifestyle", Slug = "lifestyle" }
        };

        _context.Categories.AddRange(categories);
        await _context.SaveChangesAsync();
        
        // Map for lookup
        var catMap = categories.ToDictionary(c => c.Name, c => c.Id);

        // 2. Seed Products
        // Note: Ids will be auto-generated Guids, matching constants.ts IDs strictly is hard 
        // because frontend uses string "1", "2" but backend uses Guid.
        // We will just let new Guids be generated and Frontend will fetch fresh.
        var products = new List<Product>
        {
             new Product
            {
                Name = "Nike Air Zoom Pegasus 40",
                Brand = "Nike",
                CategoryId = catMap["Running"],
                Price = 130.00m,
                Rating = 4.8,
                ReviewsCount = 1250,
                ImageUrl = "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800",
                Badges = new List<string> { "Best Seller" },
                Colors = new List<string> { "bg-white", "bg-black", "bg-green-500" },
                Sizes = new List<string> { "7", "8", "8.5", "9", "9.5", "10", "11" },
                Gender = "Men",
                Description = "A responsive ride for every run."
            },
            new Product
            {
                Name = "Adidas Ultraboost Light",
                Brand = "Adidas",
                CategoryId = catMap["Running"],
                Price = 190.00m,
                Rating = 4.7,
                ReviewsCount = 980,
                ImageUrl = "https://images.unsplash.com/photo-1587563871167-1ee79736a4c7?auto=format&fit=crop&q=80&w=800",
                Badges = new List<string> { "New" },
                Colors = new List<string> { "bg-white", "bg-gray-800" },
                Sizes = new List<string> { "8", "9", "10", "11", "12" },
                Gender = "Women",
                Description = "Lightest Ultraboost ever."
            },
            new Product
            {
                Name = "Puma Velocity Nitro 2",
                Brand = "Puma",
                CategoryId = catMap["Running"],
                Price = 120.00m,
                Rating = 4.6,
                ReviewsCount = 450,
                ImageUrl = "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=800",
                Colors = new List<string> { "bg-orange-500", "bg-black" },
                Sizes = new List<string> { "7", "8", "9", "10" },
                Gender = "Men",
                Description = "All-in-one neutral running shoe."
            },
            new Product
            {
                Name = "Nike LeBron XX",
                Brand = "Nike",
                CategoryId = catMap["Basketball"],
                Price = 200.00m,
                OriginalPrice = 220.00m,
                Rating = 4.9,
                ReviewsCount = 890,
                ImageUrl = "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=800",
                Badges = new List<string> { "Sale" },
                Colors = new List<string> { "bg-purple-600", "bg-yellow-400" },
                Sizes = new List<string> { "8", "9", "10", "11", "12", "13" },
                Gender = "Men",
                Description = "For the next generation of players."
            },
             new Product
            {
                Name = "Air Jordan 1 Mid",
                Brand = "Jordan",
                CategoryId = catMap["Lifestyle"],
                Price = 125.00m,
                Rating = 4.8,
                ReviewsCount = 3400,
                ImageUrl = "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800",
                Badges = new List<string> { "Best Seller" },
                Colors = new List<string> { "bg-red-600", "bg-white", "bg-black" },
                Sizes = new List<string> { "6", "7", "8", "9", "10", "11" },
                Gender = "Kids",
                Description = "Inspired by the original AJ1."
            },
            new Product
            {
                Name = "Saucony Endorphin Speed 3",
                Brand = "Saucony",
                CategoryId = catMap["Running"],
                Price = 170.00m,
                Rating = 4.9,
                ReviewsCount = 320,
                ImageUrl = "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=800",
                Colors = new List<string> { "bg-blue-400", "bg-pink-400" },
                Sizes = new List<string> { "8", "9", "9.5", "10" },
                Gender = "Women",
                Description = "Fast enough for race day."
            }
        };

        _context.Products.AddRange(products);
        await _context.SaveChangesAsync();

        return Ok(new { message = "Seeded successfully", count = products.Count });
    }
}
