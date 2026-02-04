using Sportswear.Application.DTOs.Wishlist;

namespace Sportswear.Application.Interfaces;

public interface IWishlistService
{
    Task<List<WishlistDto>> GetWishlistAsync(string userId);
    Task<WishlistDto> AddToWishlistAsync(string userId, string productId);
    Task RemoveFromWishlistAsync(string userId, string productId);
}
