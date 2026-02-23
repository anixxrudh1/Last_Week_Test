const express = require('express');
const cookieParser = require('cookie-parser');

const app = express();
const PORT = 3010;

// Middleware to parse cookies
app.use(cookieParser());

app.get('/visit', (req, res) => {
  let visitCount = parseInt(req.cookies.visitCount) || 0;
  visitCount++;
  
  res.cookie('visitCount', visitCount, { maxAge: 365 * 24 * 60 * 60 * 1000 });
  
  res.json({
    message: `You have visited this page ${visitCount} times`
  });
});

app.get('/reset', (req, res) => {
  res.clearCookie('visitCount');
  
  res.json({
    message: 'Visit count reset'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
