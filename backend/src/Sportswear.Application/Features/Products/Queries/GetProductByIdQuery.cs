using MediatR;
using Sportswear.Application.DTOs.Products;
using Sportswear.Application.Interfaces;

namespace Sportswear.Application.Features.Products.Queries;

public record GetProductByIdQuery(Guid Id) : IRequest<ProductDto?>, ICacheableQuery
{
    public string CacheKey => $"Product_{Id}";
    public TimeSpan? Expiration => TimeSpan.FromMinutes(60);
}


public class GetProductByIdQueryHandler : IRequestHandler<GetProductByIdQuery, ProductDto?>
{
    private readonly IProductService _productService;

    public GetProductByIdQueryHandler(IProductService productService)
    {
        _productService = productService;
    }

    public async Task<ProductDto?> Handle(GetProductByIdQuery request, CancellationToken cancellationToken)
    {
        return await _productService.GetByIdAsync(request.Id);
    }
}
