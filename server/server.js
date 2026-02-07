// server.js
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import http from 'http'; // Import http module
import { initializeSocket } from './utils/notifier.js'; // Import the socket initializer
import path from 'path';
import { fileURLToPath } from 'url';
// Import routes
import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
import productRoutes from './routes/products.js';
import customerRoutes from './routes/customers.js';
import invoiceRoutes from './routes/invoices.js';
import inventoryRoutes from './routes/inventory.js';
import reportRoutes from './routes/reports.js';
import staffRoutes from './routes/stafflogs.js';
import settingsRoutes from './routes/settings.js';
import supportRoutes from './routes/support.js';
import uploadRoutes from './routes/upload.js';
import activityLogRoutes from './routes/activityLogs.js';
dotenv.config();

const app = express();
const server = http.createServer(app); // Create an HTTP server
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename); 

// CORS Configuration
const allowedOrigins = [
  'https://billingpro.cybomb.com',
  'http://localhost:5173',  // Vite dev server
  'http://localhost:3000',  // Alternative dev server
  process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
  origin: function(origin, callback) {
    // Allow requests with no origin (mobile apps, Postman, etc.)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      console.log('Blocked by CORS:', origin);
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Tenant-ID', 'x-admin-key']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

import { tenantResolver } from './middleware/tenantResolver.js';
app.use(tenantResolver);

// Database connection
const MONGODB_URI = process.env.MONGODB_URI;
mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to Master/Default MongoDB'))
  .catch(err => console.log('MongoDB connection error:', err));


// Initialize Socket.IO
initializeSocket(server);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/invoices', invoiceRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/stafflogs', staffRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/support', supportRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/logs', activityLogRoutes);
import superAdminRoutes from './routes/superAdmin.js';
app.use('/api/super-admin', superAdminRoutes);

import clientAdminRoutes from './routes/clientAdmin.js';
app.use('/api/client-admin', clientAdminRoutes);

app.use(express.static(path.join(__dirname, 'public'))); 
// Basic route for testing
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend is working!' });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => { // Change app.listen to server.listen
  console.log(`Server running on port ${PORT}`);
  console.log(`Test the server: http://localhost:${PORT}/api/test`);
});