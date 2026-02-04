using Sportswear.Application.DTOs.Address;

namespace Sportswear.Application.Interfaces;

public interface IAddressService
{
    Task<List<AddressDto>> GetAddressesAsync(string userId);
    Task<AddressDto> CreateAddressAsync(string userId, CreateAddressRequest request);
    Task DeleteAddressAsync(string userId, string addressId);
}
