import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'VahanBazaar API',
      version: '1.0.0',
      description: 'Complete Vehicle Marketplace Backend API',
      contact: {
        name: 'VahanBazaar Team',
        email: 'support@vahanbazaar.com'
      }
    },
    servers: [
      {
        url: process.env.API_URL || 'http://localhost:5000',
        description: 'Development server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            name: { type: 'string' },
            email: { type: 'string' },
            phone: { type: 'string' },
            avatar: { type: 'string' },
            role: { type: 'string', enum: ['user', 'dealer', 'admin'] },
            isActive: { type: 'boolean' },
            createdAt: { type: 'string', format: 'date-time' }
          }
        },
        Vehicle: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            name: { type: 'string' },
            brand: { type: 'string' },
            model: { type: 'string' },
            category: { type: 'string', enum: ['bike', 'scooter', 'ev'] },
            price: { type: 'number' },
            images: { type: 'array', items: { type: 'string' } },
            specifications: { type: 'object' },
            avgRating: { type: 'number' },
            reviewCount: { type: 'number' },
            isActive: { type: 'boolean' },
            createdAt: { type: 'string', format: 'date-time' }
          }
        },
        Order: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            orderNumber: { type: 'string' },
            userId: { type: 'string' },
            items: { type: 'array' },
            totalAmount: { type: 'number' },
            status: { type: 'string', enum: ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'] },
            paymentStatus: { type: 'string', enum: ['pending', 'paid', 'failed', 'refunded'] },
            createdAt: { type: 'string', format: 'date-time' }
          }
        },
        Review: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            userId: { type: 'string' },
            vehicleId: { type: 'string' },
            rating: { type: 'number', minimum: 1, maximum: 5 },
            title: { type: 'string' },
            comment: { type: 'string' },
            isVerifiedPurchase: { type: 'boolean' },
            status: { type: 'string', enum: ['pending', 'approved', 'rejected'] },
            createdAt: { type: 'string', format: 'date-time' }
          }
        },
        TestRide: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            userId: { type: 'string' },
            vehicleId: { type: 'string' },
            preferredDate: { type: 'string', format: 'date' },
            preferredTime: { type: 'string' },
            status: { type: 'string', enum: ['pending', 'confirmed', 'completed', 'cancelled'] },
            createdAt: { type: 'string', format: 'date-time' }
          }
        },
        Error: {
          type: 'object',
          properties: {
            error: { type: 'string' },
            details: { type: 'array', items: { type: 'string' } }
          }
        }
      }
    },
    tags: [
      { name: 'Authentication', description: 'User authentication endpoints' },
      { name: 'Vehicles', description: 'Vehicle management endpoints' },
      { name: 'Orders', description: 'Order management endpoints' },
      { name: 'Reviews', description: 'Review and rating endpoints' },
      { name: 'Test Rides', description: 'Test ride booking endpoints' },
      { name: 'Cart & Wishlist', description: 'Shopping cart and wishlist endpoints' },
      { name: 'Admin', description: 'Admin dashboard and management endpoints' }
    ]
  },
  apis: ['./server/routes/*.ts', './server/routes/*.js']
};

const specs = swaggerJsdoc(options);

export { swaggerUi, specs };