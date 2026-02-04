# E-commerce Application with SePay Integration

Full-stack e-commerce application built with .NET 8 backend and React frontend, featuring SePay QR code payment integration.

## Features

- 🛍️ Product catalog with categories, filters, and search
- 🛒 Shopping cart and checkout
- 👤 User authentication and profile management
- 💳 Payment integration with SePay (QR code payments)
- 📦 Order management and tracking
- ⭐ Product reviews and ratings
- ❤️ Wishlist functionality
- 📧 Email notifications (RabbitMQ)
- ☁️ Azure Blob Storage for images

## Tech Stack

### Backend
- .NET 8 Web API
- Entity Framework Core
- SQL Server
- MassTransit + RabbitMQ
- Azure Blob Storage
- FluentValidation
- SePay Payment Gateway

### Frontend
- React 18
- TypeScript
- React Router
- Axios
- Tailwind CSS (if applicable)

## Getting Started

### Prerequisites
- .NET 8 SDK
- Node.js 18+
- SQL Server
- RabbitMQ (optional, for email notifications)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create `.env` file in `src/Sportswear.Api/`:
```env
# Database
ConnectionStrings__DefaultConnection=Server=(localdb)\\mssqllocaldb;Database=SportswearDb;Trusted_Connection=True;

# JWT
JwtSettings__Secret=your-secret-key-here
JwtSettings__Issuer=SportswearApi
JwtSettings__Audience=SportswearClient
JwtSettings__ExpiryMinutes=120

# RabbitMQ
RabbitMQ__Host=localhost
RabbitMQ__UserName=guest
RabbitMQ__Password=guest

# SePay
SePay__MerchantId=YOUR_MERCHANT_ID
SePay__SecretKey=YOUR_SECRET_KEY
SePay__CheckoutUrl=https://pay.sepay.vn/v1/checkout/init
SePay__Environment=production

# Azure Storage
AzureStorage__ConnectionString=your-connection-string
AzureStorage__ContainerName=images

# SMTP
SmtpSettings__Host=smtp.gmail.com
SmtpSettings__Port=587
SmtpSettings__User=your-email@gmail.com
SmtpSettings__Password=your-app-password
```

3. Run migrations:
```bash
dotnet ef database update --project src/Sportswear.Infrastructure --startup-project src/Sportswear.Api
```

4. Run the API:
```bash
dotnet run --project src/Sportswear.Api
```

API will be available at `https://localhost:7001`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd sportswear-co
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
VITE_API_URL=http://localhost:5291
```

4. Run development server:
```bash
npm run dev
```

Frontend will be available at `http://localhost:5173`

## SePay Integration

The application integrates with SePay for QR code payments:

1. User selects SePay payment method at checkout
2. Backend generates payment signature and form fields
3. Frontend auto-submits POST form to SePay
4. User completes payment on SePay's page
5. SePay redirects back with payment status
6. Webhook updates payment status in database

### SePay Configuration

Update `.env` with your SePay credentials:
- `SePay__MerchantId`: Your merchant ID from SePay
- `SePay__SecretKey`: Your secret key from SePay
- Use sandbox URL for testing: `https://pay-sandbox.sepay.vn/v1/checkout/init`
- Use production URL for live: `https://pay.sepay.vn/v1/checkout/init`

## Project Structure

```
Ecommerce/
├── backend/
│   └── src/
│       ├── Sportswear.Api/          # Web API controllers
│       ├── Sportswear.Application/  # DTOs, Interfaces, Validators
│       ├── Sportswear.Domain/       # Entities, Enums
│       └── Sportswear.Infrastructure/ # Services, DbContext, Migrations
└── sportswear-co/                   # React frontend
    ├── src/
    │   ├── api/                     # API client
    │   ├── context/                 # React contexts
    │   └── services/                # API services
    ├── pages/                       # Page components
    └── components/                  # Reusable components
```

## License

MIT
