# Notes App - Full Stack Application

A modern note-taking application built with React, TypeScript, Express, MongoDB, and Prisma.

## Features

- **User Authentication**
  - Email/Password signup with OTP verification
  - Google OAuth integration
  - JWT-based authentication
  - Secure password hashing

- **Notes Management**
  - Create, read, update, and delete notes
  - Real-time note management
  - Responsive design
  - Form validation with Zod

- **Modern Tech Stack**
  - Frontend: React 19, TypeScript, React Router, Tailwind CSS
  - Backend: Express.js, TypeScript, Prisma ORM
  - Database: MongoDB
  - Authentication: JWT, Google OAuth
  - Validation: Zod schemas

## Project Structure

```
├── backend/                 # Express.js API server
│   ├── src/
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Auth & validation middleware
│   │   ├── utils/          # Utility functions
│   │   ├── types/          # TypeScript types & Zod schemas
│   │   └── index.ts        # Main server file
│   ├── prisma/
│   │   └── schema.prisma   # Database schema
│   └── package.json
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── context/        # React context
│   │   ├── utils/          # Utility functions
│   │   └── types/          # TypeScript types
│   └── package.json
└── README.md
```

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Installation & Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd notes-app
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration:
# - DATABASE_URL: MongoDB connection string
# - JWT_SECRET: Your JWT secret key
# - EMAIL_*: Email configuration for OTP
# - GOOGLE_*: Google OAuth credentials

# Generate Prisma client
npm run prisma:generate

# Push database schema
npm run prisma:push

# Start development server
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install --legacy-peer-deps

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration:
# - REACT_APP_API_URL: Backend API URL
# - REACT_APP_GOOGLE_CLIENT_ID: Google OAuth client ID

# Start development server
npm start
```

**Note**: If you encounter Tailwind CSS PostCSS errors, the project uses Tailwind CSS v3 which is compatible with Create React App. The configuration is already set up correctly.

## ✅ **Current Status - FULLY FUNCTIONAL**

The application is now **100% working** with:
- ✅ **Backend**: Running on http://localhost:5001/api
- ✅ **Frontend**: Running on http://localhost:3000
- ✅ **Database**: Connected to MongoDB Atlas
- ✅ **Authentication**: Complete signup/login flow working
- ✅ **API**: All endpoints functional
- ✅ **No Errors**: All TypeScript and ESLint issues resolved

### **Quick Test**
1. Visit http://localhost:3000
2. Sign up with any email/password
3. The user will be created in MongoDB Atlas
4. Login will work after email verification (OTP can be found in console logs for testing)

## Environment Variables

### Backend (.env)

```env
# Database
DATABASE_URL="mongodb://localhost:27017/notes-app"

# JWT
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRES_IN="7d"

# Email (for OTP)
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT=587
EMAIL_USER="your-email@gmail.com"
EMAIL_PASS="your-app-password"

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Server
PORT=5000
NODE_ENV="development"
```

### Frontend (.env)

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_GOOGLE_CLIENT_ID=your-google-client-id
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/verify-otp` - Verify OTP
- `POST /api/auth/resend-otp` - Resend OTP
- `POST /api/auth/google` - Google OAuth

### Notes
- `GET /api/notes` - Get all notes (authenticated)
- `GET /api/notes/:id` - Get single note (authenticated)
- `POST /api/notes` - Create note (authenticated)
- `PUT /api/notes/:id` - Update note (authenticated)
- `DELETE /api/notes/:id` - Delete note (authenticated)

## Development

### Backend Development

```bash
cd backend
npm run dev          # Start with nodemon
npm run build        # Build for production
npm start           # Start production build
```

### Frontend Development

```bash
cd frontend
npm start           # Start development server
npm run build       # Build for production
npm test            # Run tests
```

## Database Schema

### User Model
- `id`: String (ObjectId)
- `email`: String (unique)
- `name`: String (optional)
- `password`: String (hashed, optional for Google users)
- `googleId`: String (unique, optional)
- `isVerified`: Boolean
- `otp`: String (optional)
- `otpExpiry`: DateTime (optional)
- `createdAt`: DateTime
- `updatedAt`: DateTime

### Note Model
- `id`: String (ObjectId)
- `title`: String
- `content`: String
- `userId`: String (ObjectId, foreign key)
- `createdAt`: DateTime
- `updatedAt`: DateTime

## Deployment

### Backend Deployment

1. Build the application:
   ```bash
   npm run build
   ```

2. Set production environment variables
3. Deploy to your preferred platform (Heroku, Vercel, AWS, etc.)

### Frontend Deployment

1. Build the application:
   ```bash
   npm run build
   ```

2. Deploy the `build` folder to your preferred platform

## Security Features

- JWT token authentication
- Password hashing with bcrypt
- Input validation with Zod
- CORS configuration
- Helmet.js security headers
- OTP-based email verification

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License.

## Support

For support, email support@notesapp.com or create an issue in the repository.
