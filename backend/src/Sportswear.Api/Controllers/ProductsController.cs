using MediatR;
using Microsoft.AspNetCore.Mvc;
using Sportswear.Application.DTOs.Products;
using Sportswear.Application.DTOs.Common;
using Sportswear.Application.Features.Products.Queries;
using Sportswear.Application.Features.Products.Commands;

namespace Sportswear.Api.Controllers;

[Route("api/products")]
[ApiController]
public class ProductsController : ControllerBase
{
    private readonly ISender _sender;

    public ProductsController(ISender sender)
    {
        _sender = sender;
    }

    [HttpGet]
    public async Task<ActionResult<PagedResult<ProductDto>>> GetAll(
        [FromQuery] string? search,
        [FromQuery] string? category,
        [FromQuery] decimal? minPrice,
        [FromQuery] decimal? maxPrice,
        [FromQuery] string? brand,
        [FromQuery] string? gender,
        [FromQuery] string? color,
        [FromQuery] string? size,
        [FromQuery] string? sortBy,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 10)
    {
        var query = new GetProductsQuery(search, category, minPrice, maxPrice, brand, gender, color, size, sortBy, page, pageSize);
        var products = await _sender.Send(query);
        return Ok(products);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var query = new GetProductByIdQuery(id);
        var product = await _sender.Send(query);
        if (product == null) return NotFound();
        return Ok(product);
    }

    [HttpPost]
    // [Authorize(Roles = "Admin")] // Uncomment if needed
    public async Task<IActionResult> Create(CreateProductRequest request)
    {
        try
        {
            var command = new CreateProductCommand(request);
            var product = await _sender.Send(command);
            return CreatedAtAction(nameof(GetById), new { id = product.Id }, product);
        }
        catch (Exception ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }
}
