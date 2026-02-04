using System.ComponentModel.DataAnnotations;

namespace Sportswear.Application.DTOs.Auth;

public class GoogleAuthRequest
{
    [Required]
    public string IdToken { get; set; }
}
