using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Sportswear.Application.DTOs.Payments.SePay;
using Sportswear.Application.Interfaces;
using Sportswear.Domain.Enums;

namespace Sportswear.Api.Controllers;

[Route("api/payments")]
[ApiController]
public class PaymentsController : ControllerBase
{
    private readonly IPaymentService _paymentService;
    private readonly ISePayService _sePayService;

    public PaymentsController(IPaymentService paymentService, ISePayService sePayService)
    {
        _paymentService = paymentService;
        _sePayService = sePayService;
    }

    [HttpGet("{id}")]
    [Authorize]
    public async Task<IActionResult> GetPayment(Guid id)
    {
        var payment = await _paymentService.GetPaymentByIdAsync(id);
        if (payment == null)
            return NotFound(new { message = "Payment not found" });

        return Ok(payment);
    }

    [HttpPost("sepay/webhook")]
    [AllowAnonymous]
    public async Task<IActionResult> SePayWebhook([FromForm] SePayCallbackRequest request)
    {
        try
        {
            // 1. Verify signature
            if (!_sePayService.VerifySignature(request))
            {
                return BadRequest(new { message = "Invalid signature" });
            }

            // 2. Get payment by invoice number
            var payment = await _paymentService.GetPaymentByInvoiceNumberAsync(request.OrderInvoiceNumber);
            if (payment == null)
            {
                return NotFound(new { message = "Payment not found" });
            }

            // 3. Update payment status based on SePay status
            PaymentStatus newStatus = request.Status.ToUpper() switch
            {
                "SUCCESS" or "COMPLETED" => PaymentStatus.Completed,
                "FAILED" or "ERROR" => PaymentStatus.Failed,
                "CANCELLED" or "CANCELED" => PaymentStatus.Cancelled,
                "PROCESSING" => PaymentStatus.Processing,
                _ => PaymentStatus.Pending
            };

            await _paymentService.UpdatePaymentStatusAsync(payment.Id, newStatus, request.TransactionId);

            // TODO: Update order status if payment is completed
            // You may want to inject IOrderService or handle this via events

            return Ok(new { message = "Webhook processed successfully" });
        }
        catch (Exception ex)
        {
            // Log the error
            return StatusCode(500, new { message = "Error processing webhook", error = ex.Message });
        }
    }
}
