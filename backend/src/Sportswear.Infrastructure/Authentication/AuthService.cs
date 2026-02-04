using Microsoft.AspNetCore.Identity;
using Sportswear.Application.DTOs.Auth;
using Sportswear.Application.Interfaces;
using Sportswear.Domain.Entities;

namespace Sportswear.Infrastructure.Authentication;

public class AuthService : IAuthService
{
    private readonly UserManager<User> _userManager;
    private readonly IJwtTokenGenerator _jwtTokenGenerator;

    public AuthService(UserManager<User> userManager, IJwtTokenGenerator jwtTokenGenerator)
    {
        _userManager = userManager;
        _jwtTokenGenerator = jwtTokenGenerator;
    }

    public async Task<AuthResponse> RegisterAsync(RegisterRequest request)
    {
        var existingUser = await _userManager.FindByEmailAsync(request.Email);
        if (existingUser != null)
        {
            throw new Exception("Email already exists");
        }

        var user = new User
        {
            UserName = request.Email,
            Email = request.Email,
            FullName = request.FullName,
            Address = request.Address
        };

        var result = await _userManager.CreateAsync(user, request.Password);

        if (!result.Succeeded)
        {
            var errors = string.Join(", ", result.Errors.Select(e => e.Description));
            throw new Exception($"Registration failed: {errors}");
        }

        var token = _jwtTokenGenerator.GenerateToken(user);

        return new AuthResponse(user.Id, user.Email!, user.FullName!, token);
    }

    public async Task<AuthResponse> LoginAsync(LoginRequest request)
    {
        var user = await _userManager.FindByEmailAsync(request.Email);
        if (user == null)
        {
            throw new Exception("Invalid email or password");
        }

        var result = await _userManager.CheckPasswordAsync(user, request.Password);
        if (!result)
        {
            throw new Exception("Invalid email or password");
        }

        var token = _jwtTokenGenerator.GenerateToken(user);

        return new AuthResponse(user.Id, user.Email!, user.FullName!, token);
    }
    public async Task<AuthResponse> GoogleLoginAsync(GoogleAuthRequest request)
    {
        try
        {
            var payload = await Google.Apis.Auth.GoogleJsonWebSignature.ValidateAsync(request.IdToken);
            
            var user = await _userManager.FindByEmailAsync(payload.Email);
            if (user == null)
            {
                user = new User
                {
                    Email = payload.Email,
                    UserName = payload.Email,
                    FullName = payload.Name,
                    GoogleId = payload.Subject,
                    CreatedAt = DateTime.UtcNow
                };

                var result = await _userManager.CreateAsync(user);
                if (!result.Succeeded)
                {
                    throw new Exception(string.Join(", ", result.Errors.Select(e => e.Description)));
                }
            }
            else if (string.IsNullOrEmpty(user.GoogleId))
            {
                // Link Google account if not linked
                user.GoogleId = payload.Subject;
                await _userManager.UpdateAsync(user);
            }

            var token = _jwtTokenGenerator.GenerateToken(user);
            return new AuthResponse(user.Id, user.Email!, user.FullName!, token);
        }
        catch (Google.Apis.Auth.InvalidJwtException)
        {
            throw new Exception("Invalid Google Token");
        }
    }
}
