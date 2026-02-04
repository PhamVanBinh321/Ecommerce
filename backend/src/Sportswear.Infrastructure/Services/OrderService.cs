using Microsoft.EntityFrameworkCore;
using Sportswear.Application.DTOs.Orders;
using Sportswear.Application.DTOs.Payments;
using Sportswear.Application.Interfaces;
using Sportswear.Domain.Entities;
using Sportswear.Domain.Enums;
using Sportswear.Infrastructure.Persistence;
using MassTransit;
using Microsoft.AspNetCore.Identity;
using Sportswear.Application.Events;

namespace Sportswear.Infrastructure.Services;

public class OrderService : IOrderService
{
    private readonly AppDbContext _context;
    private readonly IPublishEndpoint _publishEndpoint;
    private readonly UserManager<User> _userManager;
    private readonly ISePayService _sePayService;

    public OrderService(AppDbContext context, IPublishEndpoint publishEndpoint, UserManager<User> userManager, ISePayService sePayService)
    {
        _context = context;
        _publishEndpoint = publishEndpoint;
        _userManager = userManager;
        _sePayService = sePayService;
    }

    public async Task<InitiatePaymentResponse> CreateOrderAsync(string userId, CreateOrderRequest request)
    {
        // Validation
        if (string.IsNullOrWhiteSpace(request.ShippingAddress))
            throw new ArgumentException("Shipping address is required.");
        if (string.IsNullOrWhiteSpace(request.PhoneNumber))
            throw new ArgumentException("Phone number is required.");
        if (request.Items == null || !request.Items.Any())
            throw new ArgumentException("Order must contain at least one item.");

        foreach (var item in request.Items)
        {
            if (item.Quantity <= 0)
                throw new ArgumentException($"Quantity for product {item.ProductId} must be greater than zero.");
        }
        // Start Transaction
        using var transaction = await _context.Database.BeginTransactionAsync();

        try
        {
            // 1. Fetch all products involved to get current prices and details
            var productIds = request.Items.Select(i => i.ProductId).Distinct().ToList();
            var products = await _context.Products.Where(p => productIds.Contains(p.Id)).ToDictionaryAsync(p => p.Id);

            // 2. Create Order Items
            var orderItems = new List<OrderItem>();
            decimal totalAmount = 0;

            foreach (var itemRequest in request.Items)
            {
                if (!products.TryGetValue(itemRequest.ProductId, out var product))
                {
                    throw new Exception($"Product with ID {itemRequest.ProductId} not found");
                }

                // TODO: Strict Stock Validation
                // if (product.Stock < itemRequest.Quantity) throw new Exception("Insufficient stock");
                // product.Stock -= itemRequest.Quantity;

                var orderItem = new OrderItem
                {
                    ProductId = product.Id,
                    ProductName = product.Name, // Snapshot
                    Price = product.Price,      // Snapshot (Prevents frontend price manipulation)
                    Quantity = itemRequest.Quantity,
                    Size = itemRequest.Size,
                    Color = itemRequest.Color
                };

                orderItems.Add(orderItem);
                totalAmount += product.Price * itemRequest.Quantity;
            }

            // 3. Create Order first (without payment reference)
            var order = new Order
            {
                UserId = userId,
                OrderDate = DateTime.UtcNow,
                TotalAmount = totalAmount,
                Status = OrderStatus.Pending,
                ShippingAddress = request.ShippingAddress,
                PhoneNumber = request.PhoneNumber,
                OrderItems = orderItems
            };

            _context.Orders.Add(order);
            await _context.SaveChangesAsync(); // Save order first to get the ID

            // 4. Create Payment with Order reference
            var payment = new Payment
            {
                OrderId = order.Id, // Now we have the order ID
                Amount = totalAmount,
                Currency = "VND",
                PaymentMethod = request.PaymentMethod,
                PaymentStatus = PaymentStatus.Pending,
                SePayOrderInvoiceNumber = $"INV_{DateTimeOffset.UtcNow.ToUnixTimeSeconds()}_{Guid.NewGuid().ToString("N").Substring(0, 8)}",
                CreatedAt = DateTime.UtcNow
            };

            _context.Payments.Add(payment);
            await _context.SaveChangesAsync(); // Save payment with valid OrderId
            
            // Update order with payment reference
            order.PaymentId = payment.Id;
            await _context.SaveChangesAsync();
            
            await transaction.CommitAsync();

            try 
            {
                var user = await _userManager.FindByIdAsync(userId);
                if (user != null && !string.IsNullOrEmpty(user.Email))
                {
                    await _publishEndpoint.Publish(new OrderCreatedEvent(user.Email, order.Id.ToString(), order.TotalAmount));
                }
            }
            catch 
            {
                // Log error but don't fail the order creation
            }

            // 5. Handle payment method
            string? checkoutUrl = null;
            Dictionary<string, string>? formFields = null;
            
            if (request.PaymentMethod == Domain.Enums.PaymentMethod.SePay)
            {
                // Generate SePay checkout URL and form fields
                var baseUrl = "http://localhost:5173"; // Frontend URL for callbacks
                var sePayResponse = await _sePayService.InitiatePaymentAsync(
                    order,
                    $"{baseUrl}/payment/callback?payment=success&orderId={order.Id}",
                    $"{baseUrl}/payment/callback?payment=error&orderId={order.Id}",
                    $"{baseUrl}/payment/callback?payment=cancel&orderId={order.Id}"
                );
                checkoutUrl = sePayResponse.CheckoutUrl;
                formFields = sePayResponse.FormFields;
            }

            return new InitiatePaymentResponse(
                order.Id,
                checkoutUrl,
                request.PaymentMethod,
                formFields
            );
        }
        catch
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    public async Task<List<OrderDto>> GetMyOrdersAsync(string userId)
    {
        var orders = await _context.Orders
            .Include(o => o.OrderItems)
            .ThenInclude(oi => oi.Product) // To get images if needed
            .Include(o => o.Payment) // Include payment information
            .Where(o => o.UserId == userId)
            .OrderByDescending(o => o.OrderDate)
            .ToListAsync();

        return orders.Select(MapToDto).ToList();
    }

    private static OrderDto MapToDto(Order order)
    {
        PaymentDto? paymentDto = null;
        if (order.Payment != null)
        {
            paymentDto = new PaymentDto(
                order.Payment.Id,
                order.Payment.OrderId,
                order.Payment.Amount,
                order.Payment.Currency,
                order.Payment.PaymentMethod,
                order.Payment.PaymentStatus,
                order.Payment.TransactionId,
                order.Payment.CreatedAt,
                order.Payment.CompletedAt
            );
        }

        return new OrderDto(
            order.Id,
            order.OrderDate,
            order.TotalAmount,
            order.Status,
            order.ShippingAddress,
            order.PhoneNumber,
            order.OrderItems.Select(oi => new OrderItemDto(
                oi.ProductId,
                oi.ProductName ?? "Unknown Product",
                oi.Price,
                oi.Quantity,
                oi.Size,
                oi.Color,
                oi.Product?.ImageUrl ?? "" // Handle null product if deleted, though unlikely
            )).ToList(),
            paymentDto
        );
    }
}
