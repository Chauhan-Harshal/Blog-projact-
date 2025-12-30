# Blog Management System with Cookie-Based Authentication

A full-stack blog management application with secure user authentication using cookies, built with Node.js/Express backend and React frontend.

## Features

- **User Authentication**: Register, login, and logout with secure cookie-based sessions
- **Blog Management**: Create, read, update, and delete blog posts
- **Image Upload**: Upload and manage blog post images
- **Protected Routes**: Secure APIs that require user authentication
- **MongoDB Integration**: Persistent data storage with Mongoose ODM
- **RESTful APIs**: Well-structured API endpoints

## Project Structure

\\\
BLOG-PROJECTS-main/
 backend/
    config/
       DB.js (MongoDB connection)
       user.config.js (Multer configuration)
    controller/
       user.controller.js (Authentication logic)
       blog.controller.js (Blog CRUD operations)
    middleware/
       middleWares.js (Authentication middleware)
    model/
       user.model.js (User schema)
       blog.model.js (Blog schema)
    router/
       auth.route.js (Auth routes)
       blog.route.js (Blog routes)
    uploads/ (Image storage)
    index.js (Server entry point)
    package.json
    .env (Environment variables)

 frontend/
    src/
       components/ (React components)
       context/ (Context API for state management)
       pages/ (Page components)
       Routes/ (Route configuration)
       Services/ (API service calls)
       utils/ (Utility functions)
       App.jsx (Main app component)
       main.jsx (React entry point)
       index.css (Global styles)
    public/
    index.html
    package.json
    vite.config.js (Vite configuration)

 README.md

\\\

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Multer** - File upload handling
- **bcryptjs** - Password hashing
- **cookie-parser** - Cookie middleware
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variables

### Frontend
- **React 18** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **Vite** - Build tool

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
\\\ash
cd backend
\\\

2. Install dependencies:
\\\ash
npm install
\\\

3. Create .env file in backend folder:
\\\
PORT=5000
MONGODB_URI=mongodb://localhost:27017/blog_management_system
JWT_SECRET=your_secret_key_here
NODE_ENV=development
\\\

4. Start the server:
\\\ash
npm run dev
\\\

The backend will run on http://localhost:5000

### Frontend Setup

1. Navigate to frontend directory:
\\\ash
cd frontend
\\\

2. Install dependencies:
\\\ash
npm install
\\\

3. Start the development server:
\\\ash
npm run dev
\\\

The frontend will run on http://localhost:5173

## API Endpoints

### Authentication Routes

- **POST** \/api/auth/register\ - Register a new user
  - Body: \{ name, email, password }\
  
- **POST** \/api/auth/login\ - Login user
  - Body: \{ email, password }\
  
- **POST** \/api/auth/logout\ - Logout user
  
- **GET** \/api/auth/me\ - Get current user (requires auth)

### Blog Routes

- **GET** \/api/blogs\ - Get all blog posts (public)
  
- **GET** \/api/blogs/:id\ - Get single blog (public)
  
- **POST** \/api/blogs\ - Create new blog (requires auth)
  - Body: \{ title, content }\ (multipart/form-data with image)
  
- **PUT** \/api/blogs/:id\ - Update blog (requires auth, author only)
  - Body: \{ title, content }\ (multipart/form-data with image)
  
- **DELETE** \/api/blogs/:id\ - Delete blog (requires auth, author only)

## Database Schema

### User Collection
\\\javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  createdAt: Date,
  updatedAt: Date
}
\\\

### Blog Collection
\\\javascript
{
  title: String (required),
  content: String (required),
  imagePath: String,
  author: ObjectId (reference to User),
  createdAt: Date,
  updatedAt: Date
}
\\\

## Security Features

-  Password hashing with bcryptjs
-  Cookie-based authentication
-  Protected routes with authentication middleware
-  Author verification for blog updates/deletes
-  CORS configuration
-  HTTPOnly cookies for security

## Testing with Postman

1. **Register User**:
   - POST: http://localhost:5000/api/auth/register
   - Body (JSON):
   \\\json
   {
     "name": "John Doe",
     "email": "john@example.com",
     "password": "password123"
   }
   \\\

2. **Login User**:
   - POST: http://localhost:5000/api/auth/login
   - Body (JSON):
   \\\json
   {
     "email": "john@example.com",
     "password": "password123"
   }
   \\\
   - In Postman: Set Cookie automatically from response

3. **Create Blog with Image**:
   - POST: http://localhost:5000/api/blogs
   - Headers: Set credentials to include
   - Body (form-data):
     - title: "My First Blog"
     - content: "This is the content"
     - image: (select image file)

4. **Get All Blogs**:
   - GET: http://localhost:5000/api/blogs

5. **Get Single Blog**:
   - GET: http://localhost:5000/api/blogs/{id}

6. **Update Blog**:
   - PUT: http://localhost:5000/api/blogs/{id}
   - Body (form-data): Same as create

7. **Delete Blog**:
   - DELETE: http://localhost:5000/api/blogs/{id}

8. **Logout**:
   - POST: http://localhost:5000/api/auth/logout

## File Upload

- Maximum file size: 5MB
- Allowed formats: JPEG, PNG, GIF, WebP
- Storage: Uploaded to \ackend/uploads/\ folder
- URL: Accessible via \http://localhost:5000/uploads/{filename}\

## Environment Variables

### Backend (.env)
\\\
PORT=5000
MONGODB_URI=mongodb://localhost:27017/blog_management_system
JWT_SECRET=your_secret_key_here_change_in_production
NODE_ENV=development
\\\

## Running in Production

1. Build frontend:
\\\ash
cd frontend
npm run build
\\\

2. Set \NODE_ENV=production\ in .env

3. Update CORS origin to your domain

4. Use process manager (PM2) for backend:
\\\ash
npm install -g pm2
pm2 start index.js --name "blog-api"
\\\

## Troubleshooting

- **MongoDB Connection Error**: Ensure MongoDB is running
- **CORS Error**: Check CORS configuration in index.js
- **Image Upload Failed**: Check uploads folder permissions
- **Authentication Error**: Clear cookies and login again

## License

ISC

## Author

Blog Management System

---

For issues or questions, please open an issue in the GitHub repository.
