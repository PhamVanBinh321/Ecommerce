using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Sportswear.Domain.Entities;

public class Address
{
    [Key]
    public string Id { get; set; } = Guid.NewGuid().ToString();

    [Required]
    public string UserId { get; set; }
    
    [ForeignKey("UserId")]
    public User User { get; set; }

    [Required]
    public string Street { get; set; }

    [Required]
    public string City { get; set; }

    public string? State { get; set; }
    
    public string? ZipCode { get; set; }
    
    public string? Country { get; set; }

    public bool IsDefault { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
