 require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');
const path = require('path');
const helmet = require('helmet');

const app = express();
connectDB();

// Helmet CSP
if (process.env.NODE_ENV === 'development') {
  // Relaxed CSP for React dev server
  app.use(
    helmet.contentSecurityPolicy({
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"], // needed for React dev
        styleSrc: ["'self'", "'unsafe-inline'", "https:"],
        styleSrcElem: ["'self'", "'unsafe-inline'", "https:"],
        fontSrc: ["'self'", "https:", "data:"],
        imgSrc: ["'self'", "data:", "https:"],
        connectSrc: [
          "'self'",
          "http://localhost:5000", // backend
          "http://localhost:3000", // frontend
          "ws://localhost:3000"    // WebSocket hot reload
        ],
        objectSrc: ["'none'"],
      },
    })
  );
} else {
  // Stricter CSP for production
  // Enable CSP with directives in production
app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],
      connectSrc: ["'self'", "http://localhost:5000"]
    },
  })
);

}
// CORS (allow frontend requests)
app.use(cors({ origin: "http://localhost:3000", credentials: true }));

// Body parser
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/migrant', require('./routes/migrant'));
app.use('/api/doctor', require('./routes/doctor'));

// Static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
