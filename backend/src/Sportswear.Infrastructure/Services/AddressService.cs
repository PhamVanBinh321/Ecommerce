using Microsoft.EntityFrameworkCore;
using Sportswear.Application.DTOs.Address;
using Sportswear.Application.Interfaces;
using Sportswear.Domain.Entities;
using Sportswear.Infrastructure.Persistence;

namespace Sportswear.Infrastructure.Services;

public class AddressService : IAddressService
{
    private readonly AppDbContext _context;

    public AddressService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<AddressDto>> GetAddressesAsync(string userId)
    {
        var items = await _context.Addresses
            .Where(a => a.UserId == userId)
            .OrderByDescending(a => a.IsDefault)
            .ThenByDescending(a => a.CreatedAt)
            .ToListAsync();

        return items.Select(a => new AddressDto
        {
            Id = a.Id,
            Street = a.Street,
            City = a.City,
            State = a.State,
            ZipCode = a.ZipCode,
            Country = a.Country,
            IsDefault = a.IsDefault
        }).ToList();
    }

    public async Task<AddressDto> CreateAddressAsync(string userId, CreateAddressRequest request)
    {
        // Limit number of addresses per user
        var count = await _context.Addresses.CountAsync(a => a.UserId == userId);
        if (count >= 10)
            throw new InvalidOperationException("You cannot add more than 10 addresses.");

        // If default, unset other defaults
        if (request.IsDefault)
        {
            var defaults = await _context.Addresses
                .Where(a => a.UserId == userId && a.IsDefault)
                .ToListAsync();
            
            foreach (var def in defaults)
            {
                def.IsDefault = false;
            }
        }

        var address = new Address
        {
            UserId = userId,
            Street = request.Street,
            City = request.City,
            State = request.State,
            ZipCode = request.ZipCode,
            Country = request.Country,
            IsDefault = request.IsDefault
        };

        _context.Addresses.Add(address);
        await _context.SaveChangesAsync();

        return new AddressDto
        {
            Id = address.Id,
            Street = address.Street,
            City = address.City,
            State = address.State,
            ZipCode = address.ZipCode,
            Country = address.Country,
            IsDefault = address.IsDefault
        };
    }

    public async Task DeleteAddressAsync(string userId, string addressId)
    {
        var address = await _context.Addresses
            .FirstOrDefaultAsync(a => a.UserId == userId && a.Id == addressId);

        if (address != null)
        {
            _context.Addresses.Remove(address);
            await _context.SaveChangesAsync();
        }
    }
}
