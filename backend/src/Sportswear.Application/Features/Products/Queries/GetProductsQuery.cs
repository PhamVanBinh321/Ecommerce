using MediatR;
using Sportswear.Application.DTOs.Common;
using Sportswear.Application.DTOs.Products;
using Sportswear.Application.Interfaces;

namespace Sportswear.Application.Features.Products.Queries;

public record GetProductsQuery(
    string? Search,
    string? Category,
    decimal? MinPrice,
    decimal? MaxPrice,
    string? Brand,
    string? Gender,
    string? Color,
    string? Size,
    string? SortBy,
    int Page = 1,
    int PageSize = 10
) : IRequest<PagedResult<ProductDto>>, ICacheableQuery
{
    public string CacheKey => $"Products_{Search}_{Category}_{MinPrice}_{MaxPrice}_{Brand}_{Gender}_{Color}_{Size}_{SortBy}_{Page}_{PageSize}";
    public TimeSpan? Expiration => TimeSpan.FromMinutes(10);
}


public class GetProductsQueryHandler : IRequestHandler<GetProductsQuery, PagedResult<ProductDto>>
{
    private readonly IProductService _productService;

    public GetProductsQueryHandler(IProductService productService)
    {
        _productService = productService;
    }

    public async Task<PagedResult<ProductDto>> Handle(GetProductsQuery request, CancellationToken cancellationToken)
    {
        return await _productService.GetAllAsync(
            request.Search,
            request.Category,
            request.MinPrice,
            request.MaxPrice,
            request.Brand,
            request.Gender,
            request.Color,
            request.Size,
            request.SortBy,
            request.Page,
            request.PageSize
        );
    }
}
