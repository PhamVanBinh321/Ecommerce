namespace Sportswear.Application.DTOs.Reviews;

public record ReviewDto(
    Guid Id,
    string UserName,
    int Rating,
    string Comment,
    DateTime Date
);

public record CreateReviewRequest(
    Guid ProductId,
    int Rating,
    string Comment
);
