using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;
using Sportswear.Infrastructure.Persistence;
using Sportswear.Domain.Entities;
using Sportswear.Application.Interfaces;
using Sportswear.Infrastructure.Authentication;
using Sportswear.Infrastructure.Messaging;
using MassTransit;
using FluentValidation;
using FluentValidation.AspNetCore;

var builder = WebApplication.CreateBuilder(args);

// Load .env file
DotNetEnv.Env.Load();
builder.Configuration.AddEnvironmentVariables();


// Add services to the container.

// Register DbContext
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// Register Identity
builder.Services.AddIdentity<User, IdentityRole>()
    .AddEntityFrameworkStores<AppDbContext>()
    .AddDefaultTokenProviders();

// Register Services
builder.Services.AddValidatorsFromAssemblyContaining<Sportswear.Application.Validators.RegisterRequestValidator>();
builder.Services.AddMediatR(cfg => 
{
    cfg.RegisterServicesFromAssembly(typeof(Sportswear.Application.Validators.RegisterRequestValidator).Assembly);
    cfg.AddOpenBehavior(typeof(Sportswear.Application.Behaviors.CachingBehavior<,>));
});
builder.Services.AddStackExchangeRedisCache(options =>
{
    options.Configuration = builder.Configuration.GetConnectionString("Redis") ?? "localhost:6379";
    options.InstanceName = "Sportswear_";
});
builder.Services.AddScoped<IJwtTokenGenerator, Sportswear.Infrastructure.Authentication.JwtTokenGenerator>();
builder.Services.AddScoped<IAuthService, Sportswear.Infrastructure.Authentication.AuthService>();
builder.Services.AddScoped<IProductService, Sportswear.Infrastructure.Services.ProductService>();
builder.Services.AddScoped<IOrderService, Sportswear.Infrastructure.Services.OrderService>();
builder.Services.AddScoped<IProfileService, Sportswear.Infrastructure.Services.ProfileService>();
builder.Services.AddScoped<IReviewService, Sportswear.Infrastructure.Services.ReviewService>();
builder.Services.AddScoped<IWishlistService, Sportswear.Infrastructure.Services.WishlistService>();
builder.Services.AddScoped<IAddressService, Sportswear.Infrastructure.Services.AddressService>();
builder.Services.AddScoped<IEmailService, Sportswear.Infrastructure.Services.EmailService>();
builder.Services.AddScoped<IBlobService, Sportswear.Infrastructure.Services.AzureBlobService>();
builder.Services.AddScoped<ISePayService, Sportswear.Infrastructure.Services.SePayService>();
builder.Services.AddScoped<IPaymentService, Sportswear.Infrastructure.Services.PaymentService>();


// Register MassTransit
builder.Services.AddMassTransit(x =>
{
    x.AddConsumer<OrderCreatedConsumer>();
    x.UsingRabbitMq((context, cfg) =>
    {
        cfg.Host(builder.Configuration["RabbitMQ:Host"] ?? "localhost", h => {
            h.Username(builder.Configuration["RabbitMQ:UserName"] ?? "guest");
            h.Password(builder.Configuration["RabbitMQ:Password"] ?? "guest");
        });
        cfg.ConfigureEndpoints(context);
    });
});

// Register Authentication
builder.Services.AddAuthentication(options =>
    {
        options.DefaultAuthenticateScheme = Microsoft.AspNetCore.Authentication.JwtBearer.JwtBearerDefaults.AuthenticationScheme;
        options.DefaultChallengeScheme = Microsoft.AspNetCore.Authentication.JwtBearer.JwtBearerDefaults.AuthenticationScheme;
    })
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new Microsoft.IdentityModel.Tokens.TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = builder.Configuration["JwtSettings:Issuer"],
            ValidAudience = builder.Configuration["JwtSettings:Audience"],
            IssuerSigningKey = new Microsoft.IdentityModel.Tokens.SymmetricSecurityKey(
                System.Text.Encoding.UTF8.GetBytes(builder.Configuration["JwtSettings:Secret"]!))
        };
    });

// Add CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp",
        b => b
            .WithOrigins("http://localhost:5173", "http://localhost:3000") // Allow both Vite default and mapped port
            .AllowAnyMethod()
            .AllowAnyHeader()
            .AllowCredentials());
});

builder.Services.AddControllers(options =>
{
    options.Filters.Add<Sportswear.Api.Filters.ValidationFilterAttribute>();
});
builder.Services.AddFluentValidationAutoValidation(); // Req: FluentValidation.AspNetCore (Will install next)
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();


// builder.Services.AddValidatorsFromAssemblyContaining<Sportswear.Application.Validators.RegisterRequestValidator>();
// builder.Services.AddMediatR(cfg => 
// {
//     cfg.RegisterServicesFromAssembly(typeof(Sportswear.Application.Validators.RegisterRequestValidator).Assembly);
//     cfg.AddOpenBehavior(typeof(Sportswear.Application.Behaviors.CachingBehavior<,>));
// });

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseCors("AllowReactApp"); // Enable CORS

app.UseMiddleware<Sportswear.Api.Middleware.GlobalExceptionHandlerMiddleware>();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();
