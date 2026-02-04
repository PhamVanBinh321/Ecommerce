using Sportswear.Application.DTOs.Orders;
using Sportswear.Application.DTOs.Payments;

namespace Sportswear.Application.Interfaces;

public interface IOrderService
{
    Task<InitiatePaymentResponse> CreateOrderAsync(string userId, CreateOrderRequest request);
    Task<List<OrderDto>> GetMyOrdersAsync(string userId);
}

