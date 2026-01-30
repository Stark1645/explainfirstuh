# ExplainFirst - Setup Guide

## Prerequisites
- Java 17+
- Maven
- Node.js
- MySQL Server

## Database Setup
1. Install MySQL Server
2. Run the SQL script: `database-setup.sql`
3. Update MySQL credentials in `explainfirst-backend/src/main/resources/application.properties`

## Quick Start

1. **Install Dependencies**
   ```bash
   # Frontend
   cd explainfirst-frontend
   npm install
   
   # Backend (requires Java 17+ and Maven)
   cd ../explainfirst-backend
   mvn clean install
   ```

2. **Start the Application**
   - Double-click `start-app.bat` to start both services
   - Or run them separately:
     - Backend: Double-click `start-backend.bat`
     - Frontend: Double-click `start-frontend.bat`

3. **Access the App**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8080

## New Features Added

✅ **Authentication System**
- User registration and login
- JWT token-based authentication
- Protected API endpoints

✅ **MySQL Database**
- User management
- Evaluation history storage
- Persistent data

✅ **New API Endpoints**
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/evaluate` - Create evaluation (JWT protected)
- `GET /api/evaluate/history` - Get user's evaluation history (JWT protected)

## Database Tables
- `users` - User accounts with authentication
- `evaluations` - Evaluation results linked to users

## Test the Full System
1. Register a new user
2. Login to get JWT token
3. Submit evaluations (automatically saved to database)
4. View evaluation history

The system now has complete authentication and database persistence!