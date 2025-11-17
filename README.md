# 🖼️ MERN Gallery App

A full-stack image gallery application built with the MERN stack (MongoDB, Express, React, Node.js) that allows users to upload, view, and manage images using Cloudinary for cloud storage.

<div align="center">
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white" />
  <img src="https://img.shields.io/badge/Cloudinary-3448C5?style=for-the-badge&logo=cloudinary&logoColor=white" />
</div>

---

## 📋 Overview

MERN Gallery App is a modern image gallery application that provides a seamless experience for uploading, browsing, and viewing images. The application leverages Cloudinary's powerful image management capabilities to handle image storage, optimization, and delivery, while maintaining a clean and responsive user interface built with React and Bootstrap.

## ✨ Key Features

### 🖼️ Image Management
- **Upload Images**: Users can upload images directly to the cloud through an intuitive form interface
- **Image Gallery**: Browse all uploaded images in a responsive grid layout
- **Image Details**: View individual images with detailed information and metadata
- **Cloud Storage**: All images are stored securely on Cloudinary with automatic optimization

### 🎨 User Interface
- **Responsive Design**: Built with Bootstrap for a mobile-friendly experience across all devices
- **Modern Navigation**: Clean navbar for easy access to all features
- **Gallery View**: Grid-based layout for browsing multiple images
- **Detail View**: Dedicated page for viewing individual images with full details

### ⚡ Performance & Scalability
- **Cloud-based Storage**: Cloudinary integration for reliable and fast image delivery
- **Optimized Images**: Automatic image optimization and transformation
- **RESTful API**: Clean API design for efficient data communication
- **Temporary File Handling**: Efficient temporary file management for uploads

## 🏗️ Technical Architecture

### Backend (Node.js + Express)

**Core Technologies:**
- **Express 5.1.0**: Modern web framework for Node.js
- **MongoDB + Mongoose 8.19.1**: NoSQL database for storing image metadata
- **Cloudinary 2.7.0**: Cloud-based image management and storage
- **Express FileUpload 1.5.2**: Middleware for handling file uploads
- **CORS**: Cross-Origin Resource Sharing for frontend-backend communication
- **Dotenv**: Environment variable management for secure configuration

**API Structure:**
```
backend/
├── models/
│   └── image.js              # MongoDB image schema
├── routes/
│   ├── index.routes.js       # Base routes
│   └── images.routes.js      # Image CRUD operations
├── database.js               # MongoDB connection
└── index.js                  # Server entry point
```

**Key Features:**
- RESTful API endpoints for image operations (GET, POST, DELETE)
- Cloudinary integration for secure image upload and storage
- Temporary file handling with automatic cleanup
- CORS configuration for secure cross-origin requests
- Environment-based configuration for production and development

### Frontend (React + Vite)

**Core Technologies:**
- **React 18**: Modern UI library with hooks
- **React Router DOM**: Client-side routing
- **Bootstrap 5**: Responsive CSS framework
- **Vite**: Fast build tool and development server

**Component Structure:**
```
src/
├── components/
│   └── NavBar/
│       ├── NavBar.jsx        # Navigation component
│       └── NavBar.css        # Navigation styles
├── pages/
│   ├── ImageGallery.jsx      # Main gallery view
│   ├── ImageForm.jsx         # Upload form
│   └── ImageDetail.jsx       # Individual image view
├── App.jsx                   # Main application component
└── main.jsx                  # Application entry point
```

**Routing:**
- `/` - Image Gallery (main page)
- `/upload` - Image Upload Form
- `/images/:id` - Individual Image Detail View

### Development Tools

**Babel Configuration:**
- **@babel/preset-env**: Modern JavaScript compilation
- **@babel/plugin-transform-runtime**: Optimized runtime helpers
- **@babel/node**: ES6+ support for Node.js development

**Development Scripts:**
- `server:dev`: Run development server with hot reload using nodemon
- `server:build`: Compile backend code with Babel
- `server:start`: Run production server from compiled code

## 🔌 API Endpoints

### Images
- **GET** `/images` - Retrieve all images from the gallery
- **GET** `/images/:id` - Get specific image details by ID
- **POST** `/images/upload` - Upload new image to Cloudinary
- **DELETE** `/images/:id` - Remove image from gallery and Cloudinary

### Base
- **GET** `/` - API health check and welcome message

## 🗄️ Database Schema

**Image Model (MongoDB):**
```javascript
{
  title: String,
  description: String,
  cloudinaryId: String,      // Cloudinary public_id
  imageUrl: String,          // Cloudinary secure URL
  createdAt: Date,
  updatedAt: Date
}
```

## ☁️ Cloudinary Integration

The application uses Cloudinary for:
- **Image Storage**: Secure cloud-based storage for all uploaded images
- **Automatic Optimization**: Image compression and format optimization
- **CDN Delivery**: Fast image delivery through Cloudinary's global CDN
- **Transformations**: On-the-fly image transformations and resizing
- **Public IDs**: Unique identifiers for each uploaded image

**Configuration:**
```javascript
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET
})
```

## 🎯 Project Highlights

- **Full-Stack MERN**: Complete implementation of MongoDB, Express, React, and Node.js
- **Modern Architecture**: Clean separation between frontend and backend
- **Cloud Integration**: Professional cloud storage solution with Cloudinary
- **Responsive Design**: Mobile-first approach with Bootstrap
- **RESTful API**: Well-structured API following REST principles
- **ES6+ JavaScript**: Modern JavaScript syntax with Babel transpilation
- **Development Workflow**: Hot reload and optimized build processes
- **Scalable Structure**: Modular component and route organization

## 🔒 Environment Variables

Required environment variables for the backend:

```env
# Server Configuration
PORT=4000

# Cloudinary Configuration
CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret

# MongoDB Configuration
MONGODB_URI=your_mongodb_connection_string
```

## 📦 Dependencies

### Backend
- **Production**: express, mongoose, cloudinary, cors, dotenv, express-fileupload
- **Development**: babel (core, cli, node), nodemon, rimraf, ncp

### Frontend
- **Production**: react, react-dom, react-router-dom, bootstrap
- **Development**: vite, @vitejs/plugin-react

## 🚀 Technical Stack Summary

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Database** | MongoDB + Mongoose | Image metadata storage |
| **Backend** | Node.js + Express | RESTful API server |
| **Cloud Storage** | Cloudinary | Image hosting and CDN |
| **Frontend** | React + Vite | User interface |
| **Styling** | Bootstrap 5 | Responsive design |
| **Routing** | React Router | SPA navigation |
| **Build Tool** | Vite + Babel | Fast builds and transpilation |

---

<div align="center">
  <p>Built with ❤️ by Luciano Joaquin Maciel</p>
  <p>
    <a href="https://github.com/lucianomaciel10">GitHub</a> •
    <a href="https://www.linkedin.com/in/luciano-maciel-53253430a/">LinkedIn</a>
  </p>
</div>
