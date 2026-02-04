namespace Sportswear.Application.DTOs.Address;

public class CreateAddressRequest
{
    public string Street { get; set; }
    public string City { get; set; }
    public string? State { get; set; }
    public string? ZipCode { get; set; }
    public string? Country { get; set; }
    public bool IsDefault { get; set; }
}
