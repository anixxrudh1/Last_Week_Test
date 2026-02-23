const express = require('express');
const session = require('express-session');

const app = express();
const PORT = 3099;

// Middleware setup
app.use(express.json());

app.use(session({
  secret: 'your-secret-key',
  resave: true,
  saveUninitialized: true,
  cookie: { 
    maxAge: 1000 * 60 * 60 * 24, // 24 hours
    httpOnly: true 
  }
}));

const isAuthenticated = (req, res, next) => {
  if (req.session.user) {
    next();
  } else {
    res.status(401).send('Unauthorised');
  }
};

app.get('/loginAdmin', (req, res) => {
  req.session.user = {
    role: 'Admin',
    name: 'Admin User'
  };
  res.send('Admin LoggedIn');
});

app.get('/loginClient', (req, res) => {
  req.session.user = {
    role: 'Client',
    name: 'Client User'
  };
  res.send('Client LoggedIn');
});

app.get('/dashboard', isAuthenticated, (req, res) => {
  const role = req.session.user.role;
  res.send(`Welcome ${role}`);
});

app.get('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.send('Error during logout');
    }
    res.send('Session Destroyed');
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
