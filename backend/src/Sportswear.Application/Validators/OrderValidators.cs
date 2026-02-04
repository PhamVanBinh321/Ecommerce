using FluentValidation;
using Sportswear.Application.DTOs.Orders;

namespace Sportswear.Application.Validators;

public class CreateOrderRequestValidator : AbstractValidator<CreateOrderRequest>
{
    public CreateOrderRequestValidator()
    {
        RuleFor(x => x.ShippingAddress).NotEmpty();
        RuleFor(x => x.PhoneNumber).NotEmpty();
        RuleFor(x => x.Items).NotEmpty().WithMessage("Cart cannot be empty");
        RuleForEach(x => x.Items).ChildRules(items =>
        {
            items.RuleFor(i => i.ProductId).NotEmpty();
            items.RuleFor(i => i.Quantity).GreaterThan(0);
            items.RuleFor(i => i.Size).NotEmpty();
            items.RuleFor(i => i.Color).NotEmpty();
        });
    }
}
