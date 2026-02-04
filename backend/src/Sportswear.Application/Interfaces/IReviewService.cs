using Sportswear.Application.DTOs.Reviews;

namespace Sportswear.Application.Interfaces;

public interface IReviewService
{
    Task<List<ReviewDto>> GetByProductIdAsync(Guid productId);
    Task<ReviewDto> CreateAsync(string userId, CreateReviewRequest request);
}
