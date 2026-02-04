using Sportswear.Domain.Entities;

namespace Sportswear.Application.Interfaces;

public interface IJwtTokenGenerator
{
    string GenerateToken(User user);
}
