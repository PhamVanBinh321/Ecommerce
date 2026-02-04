using Microsoft.AspNetCore.Identity;
using Sportswear.Application.DTOs.Profile;
using Sportswear.Application.Interfaces;
using Sportswear.Domain.Entities;

namespace Sportswear.Infrastructure.Services;

public class ProfileService : IProfileService
{
    private readonly UserManager<User> _userManager;

    public ProfileService(UserManager<User> userManager)
    {
        _userManager = userManager;
    }

    public async Task<UserProfileDto> GetProfileAsync(string userId)
    {
        var user = await _userManager.FindByIdAsync(userId);
        if (user == null) throw new Exception("User not found");

        return new UserProfileDto(
            user.Id,
            user.Email!,
            user.FullName ?? "",
            user.Address ?? "",
            user.PhoneNumber ?? ""
        );
    }

    public async Task<UserProfileDto> UpdateProfileAsync(string userId, UpdateProfileRequest request)
    {
        var user = await _userManager.FindByIdAsync(userId);
        if (user == null) throw new Exception("User not found");

        if (!string.IsNullOrWhiteSpace(request.FullName)) user.FullName = request.FullName;
        if (!string.IsNullOrWhiteSpace(request.Address)) user.Address = request.Address;
        if (!string.IsNullOrWhiteSpace(request.PhoneNumber)) user.PhoneNumber = request.PhoneNumber;

        var result = await _userManager.UpdateAsync(user);
        if (!result.Succeeded)
        {
            var errors = string.Join(", ", result.Errors.Select(e => e.Description));
            throw new Exception($"Update failed: {errors}");
        }

        return new UserProfileDto(
            user.Id,
            user.Email!,
            user.FullName ?? "",
            user.Address ?? "",
            user.PhoneNumber ?? ""
        );
    }
}
