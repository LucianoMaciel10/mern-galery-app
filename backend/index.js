import express from 'express'
import fileUpload from 'express-fileupload'
import './database'

import indexRoutes from './routes/index.routes'
import imagesRoutes from './routes/images.routes'
import dotenv from 'dotenv'
dotenv.config()

import { v2 as cloudinary } from 'cloudinary'
import cors from 'cors'

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET
})

const app = express()

app.set('port', process.env.PORT || 4000)

// Parse JSON
app.use(express.json())

// Configurar CORS
app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}))

// File upload
app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: '/tmp',   
  })
)

// Rutas
app.use(indexRoutes)
app.use(imagesRoutes)

app.listen(app.get('port'))
console.log('Server on port', app.get('port'))
