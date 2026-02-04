namespace Sportswear.Application.DTOs.Profile;

public record UserProfileDto(
    string Id,
    string Email,
    string FullName,
    string Address,
    string PhoneNumber
);

public record UpdateProfileRequest(
    string FullName,
    string Address,
    string PhoneNumber
);
