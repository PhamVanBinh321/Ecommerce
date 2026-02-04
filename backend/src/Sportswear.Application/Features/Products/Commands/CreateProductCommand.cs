using MediatR;
using Sportswear.Application.DTOs.Products;
using Sportswear.Application.Interfaces;

namespace Sportswear.Application.Features.Products.Commands;

public record CreateProductCommand(CreateProductRequest Request) : IRequest<ProductDto>;

public class CreateProductCommandHandler : IRequestHandler<CreateProductCommand, ProductDto>
{
    private readonly IProductService _productService;

    public CreateProductCommandHandler(IProductService productService)
    {
        _productService = productService;
    }

    public async Task<ProductDto> Handle(CreateProductCommand request, CancellationToken cancellationToken)
    {
        return await _productService.CreateAsync(request.Request);
    }
}
