const express = require('express');
const app = express();
const path = require('path');

// Serve static files (CSS)
app.use(express.static(path.join(__dirname, 'public')));

// Set EJS as the template engine
app.set('view engine', 'ejs');

// Custom middleware to check working hours
app.use((req, res, next) => {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 6 = Saturday
  const hour = now.getHours(); // 0-23

  if (day === 0 || day === 6 || hour < 9 || hour >= 17) {
    res.send("<h1>Sorry! The website is available only during working hours (Mon-Fri, 9-17)</h1>");
  } else {
    next(); // continue to routes
  }
});

// Routes
app.get('/', (req, res) => {
  res.render('home');
});

app.get('/services', (req, res) => {
  res.render('services');
});

app.get('/contact', (req, res) => {
  res.render('contact');
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
