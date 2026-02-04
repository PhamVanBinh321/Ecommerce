using MediatR;
using Sportswear.Application.Interfaces;

namespace Sportswear.Application.Features.Products.Commands;

public record DeleteProductCommand(Guid Id) : IRequest<bool>;

public class DeleteProductCommandHandler : IRequestHandler<DeleteProductCommand, bool>
{
    // Assuming IProductService has a DeleteAsync method, or we need to add it.
    // Checking IProductService again in next steps if needed, for now assuming it exists or will be added.
    private readonly IProductService _productService;

    public DeleteProductCommandHandler(IProductService productService)
    {
        _productService = productService;
    }

    public async Task<bool> Handle(DeleteProductCommand request, CancellationToken cancellationToken)
    {
        // Placeholder: Actual implementation depends on IProductService having Delete
        // If not, I'll need to update IProductService or implement logic here directly (better to stick to service for now)
         throw new NotImplementedException("Delete method needs to be verified in IProductService");
    }
}
