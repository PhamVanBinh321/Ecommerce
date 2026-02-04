# 🛍️ Full-Stack E-Commerce Platform with Payment Integration

A modern, production-ready e-commerce application built with .NET 8 and React, featuring real-time payment processing through SePay gateway, event-driven architecture, and cloud storage integration.

[![.NET](https://img.shields.io/badge/.NET-8.0-512BD4?logo=dotnet)](https://dotnet.microsoft.com/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![SQL Server](https://img.shields.io/badge/SQL%20Server-2022-CC2927?logo=microsoft-sql-server)](https://www.microsoft.com/sql-server)

## 📋 Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Database Schema](#database-schema)
- [API Documentation](#api-documentation)
- [Payment Integration](#payment-integration)
- [Getting Started](#getting-started)
- [Screenshots](#screenshots)
- [Challenges & Solutions](#challenges--solutions)

## 🎯 Overview

This is a comprehensive full-stack e-commerce solution designed to demonstrate modern software development practices, clean architecture principles, and integration with third-party payment services. The application handles the complete e-commerce workflow from product browsing to payment processing and order fulfillment.

**Live Demo:** [Coming Soon]  
**Repository:** [GitHub Link]

## ✨ Key Features

### Customer Features
- 🔐 **Secure Authentication** - JWT-based authentication with refresh tokens
- 🛒 **Shopping Cart** - Real-time cart management with persistent storage
- 🔍 **Advanced Search & Filtering** - Product search with multiple filter options
- ⭐ **Product Reviews** - Rate and review products with image uploads
- ❤️ **Wishlist Management** - Save favorite products for later
- 💳 **Multiple Payment Methods** - Cash on delivery and SePay QR code payments
- 📦 **Order Tracking** - Real-time order status updates
- 👤 **User Profile** - Manage personal information and addresses
- 📧 **Email Notifications** - Automated order confirmations via event-driven system

### Admin Features
- 📊 **Product Management** - CRUD operations for products and categories
- 📈 **Order Management** - View and update order statuses
- 💰 **Payment Tracking** - Monitor payment transactions and statuses
- 👥 **User Management** - View customer information and order history

### Technical Features
- 🏗️ **Clean Architecture** - Separation of concerns with Domain, Application, Infrastructure layers
- 🔄 **Event-Driven Architecture** - Asynchronous processing with RabbitMQ and MassTransit
- 💾 **Caching Strategy** - Redis caching for improved performance
- ☁️ **Cloud Storage** - Azure Blob Storage for product images
- 🔒 **Security** - HMAC-SHA256 signature verification for payment webhooks
- 📝 **Validation** - FluentValidation for request validation
- 🎯 **CQRS Pattern** - Separation of read and write operations
- 🔍 **Logging** - Comprehensive logging for debugging and monitoring

## 🛠️ Technology Stack

### Backend (.NET 8)

#### Core Framework
- **ASP.NET Core 8.0** - Web API framework
- **Entity Framework Core 8.0** - ORM for database operations
- **SQL Server** - Relational database

#### Architecture & Patterns
- **Clean Architecture** - Domain-driven design with clear layer separation
- **Repository Pattern** - Data access abstraction
- **CQRS** - Command Query Responsibility Segregation
- **Dependency Injection** - Built-in IoC container

#### Libraries & Tools
- **MassTransit** - Message broker abstraction for RabbitMQ
- **RabbitMQ** - Message queue for event-driven architecture
- **FluentValidation** - Request validation
- **AutoMapper** - Object-to-object mapping
- **Azure Blob Storage SDK** - Cloud file storage
- **MailKit** - Email sending
- **BCrypt.Net** - Password hashing

#### Security
- **JWT Bearer Authentication** - Stateless authentication
- **HMAC-SHA256** - Payment signature verification
- **CORS** - Cross-origin resource sharing configuration

### Frontend (React)

#### Core Framework
- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and dev server

#### State Management & Routing
- **React Context API** - Global state management
- **React Router v6** - Client-side routing

#### HTTP & API
- **Axios** - HTTP client with interceptors
- **Axios Interceptors** - Request/response transformation and error handling

#### UI & Styling
- **Lucide React** - Icon library
- **Custom CSS** - Responsive design
- **CSS Modules** - Scoped styling

### DevOps & Tools
- **Git** - Version control
- **GitHub** - Code repository
- **dotnet CLI** - .NET command-line tools
- **npm** - Package manager

### Third-Party Integrations
- **SePay Payment Gateway** - QR code payment processing
- **Azure Cloud Services** - Blob storage for images
- **SMTP (Gmail)** - Email delivery

## 🏛️ Architecture

### Backend Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Presentation Layer                   │
│  ┌──────────────────────────────────────────────────┐  │
│  │         ASP.NET Core Web API (Controllers)       │  │
│  │  - Authentication, Authorization                 │  │
│  │  - Request/Response handling                     │  │
│  │  - Global exception handling                     │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                   Application Layer                      │
│  ┌──────────────────────────────────────────────────┐  │
│  │  - DTOs (Data Transfer Objects)                  │  │
│  │  - Interfaces (Service contracts)                │  │
│  │  - Validators (FluentValidation)                 │  │
│  │  - Events (Domain events)                        │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                    Domain Layer                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  - Entities (Order, Product, Payment, User)      │  │
│  │  - Enums (OrderStatus, PaymentStatus)            │  │
│  │  - Value Objects                                 │  │
│  │  - Domain Logic                                  │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                 Infrastructure Layer                     │
│  ┌──────────────────────────────────────────────────┐  │
│  │  - DbContext (EF Core)                           │  │
│  │  - Services (Business logic implementation)      │  │
│  │  - External Services (SePay, Azure, Email)       │  │
│  │  - Message Consumers (RabbitMQ)                  │  │
│  │  - Migrations                                    │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│              External Services & Storage                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌────────┐ │
│  │SQL Server│  │ RabbitMQ │  │  Azure   │  │ SePay  │ │
│  │          │  │          │  │  Blob    │  │Gateway │ │
│  └──────────┘  └──────────┘  └──────────┘  └────────┘ │
└─────────────────────────────────────────────────────────┘
```

### Frontend Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    React Application                     │
│                                                          │
│  ┌────────────────────────────────────────────────┐    │
│  │              Pages (Route Components)           │    │
│  │  - Home, Product Listing, Detail, Cart         │    │
│  │  - Checkout, Profile, Payment Callback         │    │
│  └────────────────────────────────────────────────┘    │
│                           │                              │
│  ┌────────────────────────────────────────────────┐    │
│  │           Reusable Components                   │    │
│  │  - Navbar, Footer, ProductCard                 │    │
│  │  - ProtectedRoute, Toast                       │    │
│  └────────────────────────────────────────────────┘    │
│                           │                              │
│  ┌────────────────────────────────────────────────┐    │
│  │              Context Providers                  │    │
│  │  - AuthContext (User authentication)           │    │
│  │  - CartContext (Shopping cart state)           │    │
│  │  - ToastContext (Notifications)                │    │
│  └────────────────────────────────────────────────┘    │
│                           │                              │
│  ┌────────────────────────────────────────────────┐    │
│  │              API Services                       │    │
│  │  - orderService, productService                │    │
│  │  - authService, paymentService                 │    │
│  │  - Axios client with interceptors              │    │
│  └────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
                  Backend REST API
```

## 📁 Project Structure

```
Ecommerce/
├── backend/
│   ├── Ecommerce.sln
│   └── src/
│       ├── Sportswear.Api/                    # Web API Layer
│       │   ├── Controllers/                   # API endpoints
│       │   │   ├── AuthController.cs
│       │   │   ├── OrdersController.cs
│       │   │   ├── PaymentsController.cs
│       │   │   ├── ProductsController.cs
│       │   │   └── ProfileController.cs
│       │   ├── Middleware/                    # Custom middleware
│       │   ├── Filters/                       # Action filters
│       │   ├── Program.cs                     # App configuration
│       │   └── appsettings.json
│       │
│       ├── Sportswear.Application/            # Application Layer
│       │   ├── DTOs/                          # Data transfer objects
│       │   │   ├── Orders/
│       │   │   ├── Payments/
│       │   │   │   └── SePay/
│       │   │   └── Products/
│       │   ├── Interfaces/                    # Service contracts
│       │   │   ├── IOrderService.cs
│       │   │   ├── IPaymentService.cs
│       │   │   └── ISePayService.cs
│       │   ├── Validators/                    # FluentValidation
│       │   └── Events/                        # Domain events
│       │
│       ├── Sportswear.Domain/                 # Domain Layer
│       │   ├── Entities/                      # Domain entities
│       │   │   ├── Order.cs
│       │   │   ├── OrderItem.cs
│       │   │   ├── Payment.cs
│       │   │   ├── Product.cs
│       │   │   └── User.cs
│       │   ├── Enums/                         # Enumerations
│       │   │   ├── OrderStatus.cs
│       │   │   ├── PaymentStatus.cs
│       │   │   └── PaymentMethod.cs
│       │   └── Common/                        # Shared domain logic
│       │
│       └── Sportswear.Infrastructure/         # Infrastructure Layer
│           ├── Persistence/
│           │   ├── AppDbContext.cs            # EF Core context
│           │   └── Migrations/                # Database migrations
│           ├── Services/                      # Service implementations
│           │   ├── OrderService.cs
│           │   ├── PaymentService.cs
│           │   ├── SePayService.cs
│           │   ├── AzureBlobService.cs
│           │   └── EmailService.cs
│           ├── Messaging/                     # RabbitMQ consumers
│           │   └── OrderCreatedConsumer.cs
│           └── Authentication/
│               └── AuthService.cs
│
└── sportswear-co/                             # Frontend
    ├── src/
    │   ├── api/
    │   │   └── axiosClient.ts                 # Axios configuration
    │   ├── context/                           # React contexts
    │   │   ├── AuthContext.tsx
    │   │   ├── CartContext.tsx
    │   │   └── ToastContext.tsx
    │   └── services/                          # API services
    │       ├── authService.ts
    │       ├── orderService.ts
    │       ├── paymentService.ts
    │       └── productService.ts
    ├── pages/                                 # Page components
    │   ├── Home.tsx
    │   ├── Listing.tsx
    │   ├── Detail.tsx
    │   ├── Cart.tsx
    │   ├── Checkout.tsx
    │   ├── Profile.tsx
    │   └── PaymentCallback.tsx
    ├── components/                            # Reusable components
    │   ├── Navbar.tsx
    │   ├── Footer.tsx
    │   ├── ProductCard.tsx
    │   └── ProtectedRoute.tsx
    ├── App.tsx
    ├── package.json
    └── vite.config.ts
```

## 🗄️ Database Schema

### Core Entities

**Users**
- Identity management with ASP.NET Core Identity
- Email, password (hashed), profile information

**Products**
- Product catalog with images, pricing, categories
- Ratings, reviews, stock management
- Support for variants (sizes, colors)

**Orders**
- Order header with customer information
- Order items (product snapshots to prevent price manipulation)
- Shipping address, phone number
- Order status tracking

**Payments**
- Payment records linked to orders (one-to-one)
- Payment method, status, amount
- SePay transaction details
- Webhook callback data

**OrderItems**
- Line items for each order
- Product snapshots (name, price at time of order)
- Quantity, size, color selections

### Relationships

```
User (1) ──────── (N) Order
Order (1) ──────── (1) Payment
Order (1) ──────── (N) OrderItem
OrderItem (N) ──── (1) Product
User (1) ──────── (N) Review
Product (1) ─────── (N) Review
User (1) ──────── (N) Wishlist
Product (1) ─────── (N) Wishlist
```

## 🔌 API Documentation

### Authentication Endpoints

```
POST   /api/auth/register          # Register new user
POST   /api/auth/login             # Login and get JWT token
POST   /api/auth/google-login      # Google OAuth login
```

### Product Endpoints

```
GET    /api/products               # Get all products (with pagination)
GET    /api/products/{id}          # Get product by ID
GET    /api/products/category/{id} # Get products by category
POST   /api/products               # Create product (Admin)
PUT    /api/products/{id}          # Update product (Admin)
DELETE /api/products/{id}          # Delete product (Admin)
```

### Order Endpoints

```
POST   /api/orders                 # Create new order
GET    /api/orders/my-orders       # Get user's orders
GET    /api/orders/{id}            # Get order details
PUT    /api/orders/{id}/status     # Update order status (Admin)
```

### Payment Endpoints

```
GET    /api/payments/{id}          # Get payment details
POST   /api/payments/sepay/webhook # SePay webhook callback
```

### Profile Endpoints

```
GET    /api/profile                # Get user profile
PUT    /api/profile                # Update profile
GET    /api/profile/addresses      # Get saved addresses
POST   /api/profile/addresses      # Add new address
```

## 💳 Payment Integration

### SePay QR Code Payment Flow

1. **Checkout Initiation**
   - User selects SePay payment method
   - Frontend sends order request to backend

2. **Payment Preparation**
   - Backend creates Order and Payment entities
   - Generates HMAC-SHA256 signature using merchant secret key
   - Prepares form fields with payment data

3. **Form Submission**
   - Backend returns checkout URL and signed form fields
   - Frontend auto-submits POST form to SePay gateway
   - User redirected to SePay payment page

4. **Payment Processing**
   - User scans QR code or completes payment on SePay
   - SePay processes the transaction

5. **Callback Handling**
   - SePay sends webhook to backend with payment result
   - Backend verifies signature to ensure authenticity
   - Updates payment status in database
   - SePay redirects user back to frontend with status

6. **Order Completion**
   - Frontend displays payment result
   - User can view order in profile

### Security Measures

- **HMAC-SHA256 Signature**: All payment requests signed with merchant secret
- **Signature Verification**: Webhook callbacks verified before processing
- **HTTPS Only**: All payment communications encrypted
- **No Client-Side Secrets**: Signature generation only on backend

## 🚀 Getting Started

### Prerequisites

- .NET 8 SDK
- Node.js 18+ and npm
- SQL Server (LocalDB or full instance)
- RabbitMQ (optional, for email notifications)
- Azure Storage Account (optional, for image uploads)
- SePay merchant account

### Backend Setup

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/ecommerce-sepay.git
cd ecommerce-sepay/backend
```

2. **Configure environment variables**

Create `.env` file in `src/Sportswear.Api/`:

```env
# Database
ConnectionStrings__DefaultConnection=Server=(localdb)\\mssqllocaldb;Database=SportswearDb;Trusted_Connection=True;

# JWT
JwtSettings__Secret=your-super-secret-key-min-32-characters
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
AzureStorage__ConnectionString=DefaultEndpointsProtocol=https;AccountName=...
AzureStorage__ContainerName=product-images

# SMTP
SmtpSettings__Host=smtp.gmail.com
SmtpSettings__Port=587
SmtpSettings__User=your-email@gmail.com
SmtpSettings__Password=your-app-password
```

3. **Run database migrations**
```bash
dotnet ef database update --project src/Sportswear.Infrastructure --startup-project src/Sportswear.Api
```

4. **Run the API**
```bash
dotnet run --project src/Sportswear.Api
```

API will be available at `https://localhost:7001`

### Frontend Setup

1. **Navigate to frontend directory**
```bash
cd ../sportswear-co
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment**

Create `.env` file:
```env
VITE_API_URL=http://localhost:5291
```

4. **Run development server**
```bash
npm run dev
```

Frontend will be available at `http://localhost:5173`

## 📸 Screenshots

[Add screenshots of your application here]

## 🎯 Challenges & Solutions

### Challenge 1: Foreign Key Constraint Violation
**Problem**: When creating orders with payments, EF Core was trying to insert Payment before Order, causing FK constraint errors.

**Solution**: Restructured the entity creation order:
1. Create and save Order first to get the ID
2. Create Payment with valid OrderId reference
3. Update Order with PaymentId
4. Commit transaction

### Challenge 2: SePay Form Submission
**Problem**: Simple URL redirect wasn't working with SePay - they require POST form submission with signature.

**Solution**: 
- Backend generates HMAC-SHA256 signature and returns all form fields
- Frontend creates hidden form dynamically and auto-submits
- Ensures secure payment data transmission

### Challenge 3: Event-Driven Email Notifications
**Problem**: Sending emails synchronously was blocking order creation and slowing down the API.

**Solution**: Implemented event-driven architecture:
- Publish `OrderCreatedEvent` to RabbitMQ after order creation
- Separate consumer processes email sending asynchronously
- Order creation remains fast and responsive

## 📝 Key Learnings

- **Clean Architecture**: Separation of concerns makes the codebase maintainable and testable
- **Payment Integration**: Proper signature verification is crucial for security
- **Event-Driven Design**: Asynchronous processing improves performance and scalability
- **TypeScript**: Type safety prevents runtime errors and improves developer experience
- **Entity Framework**: Understanding relationship configurations prevents database errors

## 🔮 Future Enhancements

- [ ] Add Redis caching for product catalog
- [ ] Implement real-time order tracking with SignalR
- [ ] Add admin dashboard with analytics
- [ ] Implement product recommendations using ML
- [ ] Add support for multiple payment gateways
- [ ] Implement inventory management system
- [ ] Add automated testing (unit, integration, E2E)
- [ ] Deploy to Azure/AWS with CI/CD pipeline

## 👨‍💻 Author

**Your Name**
- Email: your.email@example.com
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)
- Portfolio: [Your Portfolio](https://yourportfolio.com)

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

⭐ If you found this project interesting, please consider giving it a star!
