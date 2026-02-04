using Microsoft.EntityFrameworkCore;
using Sportswear.Application.DTOs.Reviews;
using Sportswear.Application.Interfaces;
using Sportswear.Domain.Entities;
using Sportswear.Infrastructure.Persistence;

namespace Sportswear.Infrastructure.Services;

public class ReviewService : IReviewService
{
    private readonly AppDbContext _context;

    public ReviewService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<ReviewDto>> GetByProductIdAsync(Guid productId)
    {
        var reviews = await _context.Reviews
            .Include(r => r.User)
            .Where(r => r.ProductId == productId)
            .OrderByDescending(r => r.CreatedAt)
            .ToListAsync();

        return reviews.Select(r => new ReviewDto(
            r.Id,
            r.User != null ? r.User.FullName : "Anonymous", // Ensure User is loaded
            r.Rating,
            r.Comment,
            r.CreatedAt
        )).ToList();
    }

    public async Task<ReviewDto> CreateAsync(string userId, CreateReviewRequest request)
    {
        // One review per user per product logic? For now, allow multiple or just standard.
        // Optional: Check if user purchased the product (advanced). Skipping for now.

        var review = new Review
        {
            ProductId = request.ProductId,
            UserId = userId,
            Rating = request.Rating,
            Comment = request.Comment
        };

        _context.Reviews.Add(review);
        
        // Update Product stats (Rating/ReviewsCount)
        var product = await _context.Products.FindAsync(request.ProductId);
        if (product != null)
        {
             // Simple average update logic
             // Ideally this should be calculated from aggregate or triggered job, 
             // but for simple demo:
             var currentCount = product.ReviewsCount;
             var currentRating = product.Rating;
             
             // New average = ((OldAvg * OldCount) + NewRating) / (OldCount + 1)
             var newCount = currentCount + 1;
             var newRating = ((currentRating * currentCount) + request.Rating) / newCount;
             
             product.ReviewsCount = newCount;
             product.Rating = newRating;
        }

        await _context.SaveChangesAsync();

        // Reload to get User info if needed
        await _context.Entry(review).Reference(r => r.User).LoadAsync();

        return new ReviewDto(
            review.Id,
            review.User?.FullName ?? "Me",
            review.Rating,
            review.Comment,
            review.CreatedAt
        );
    }
}
