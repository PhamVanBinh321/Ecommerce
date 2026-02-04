using Sportswear.Application.DTOs.Profile;

namespace Sportswear.Application.Interfaces;

public interface IProfileService
{
    Task<UserProfileDto> GetProfileAsync(string userId);
    Task<UserProfileDto> UpdateProfileAsync(string userId, UpdateProfileRequest request);
}
