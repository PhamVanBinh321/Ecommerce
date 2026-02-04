using Microsoft.AspNetCore.Identity;

namespace Sportswear.Domain.Entities;

public class User : IdentityUser
{
    public string? FullName { get; set; }
    public string? GoogleId { get; set; }
    public string? Address { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
