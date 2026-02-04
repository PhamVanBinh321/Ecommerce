using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Sportswear.Application.Interfaces;

namespace Sportswear.Api.Controllers;

[Route("api/images")]
[ApiController]
public class ImagesController : ControllerBase
{
    private readonly IBlobService _blobService;

    public ImagesController(IBlobService blobService)
    {
        _blobService = blobService;
    }

    [HttpPost("upload")]
    [Authorize] // Require auth to upload images
    public async Task<IActionResult> Upload(IFormFile file)
    {
        if (file == null || file.Length == 0)
            return BadRequest("No file uploaded.");

        try
        {
            using var stream = file.OpenReadStream();
            var url = await _blobService.UploadAsync(stream, file.FileName, file.ContentType);
            return Ok(new { Url = url });
        }
        catch (Exception ex)
        {
            // Log the exception
            return StatusCode(500, $"Internal server error: {ex.Message}");
        }
    }
}
