const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const validator = require('validator');
const router = express.Router();

// In-memory database (for demo purposes)
const users = [];

// Helper functions
const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2);
const findUserByEmail = (email) => users.find(user => user.email === email);
const generateToken = (userId) => jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' });

// Register route
router.post('/register', async (req, res) => {
    try {
        const { firstName, lastName, email, password } = req.body;

        // Validation
        if (!firstName || !lastName || !email || !password) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        if (!validator.isEmail(email)) {
            return res.status(400).json({ error: 'Invalid email format' });
        }

        if (password.length < 6) {
            return res.status(400).json({ error: 'Password must be at least 6 characters long' });
        }

        if (findUserByEmail(email)) {
            return res.status(400).json({ error: 'User already exists' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = {
            id: generateId(),
            firstName: validator.escape(firstName),
            lastName: validator.escape(lastName),
            email: validator.escape(email),
            password: hashedPassword,
            createdAt: new Date().toISOString()
        };

        users.push(user);

        // Generate token
        const token = generateToken(user.id);

        // Return user without password
        const { password: _, ...userWithoutPassword } = user;
        res.status(201).json({ 
            user: userWithoutPassword, 
            token,
            message: 'User created successfully' 
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Login route
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validation
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        if (!validator.isEmail(email)) {
            return res.status(400).json({ error: 'Invalid email format' });
        }

        // Find user
        const user = findUserByEmail(email);
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Check password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Generate token
        const token = generateToken(user.id);

        // Return user without password
        const { password: _, ...userWithoutPassword } = user;
        res.json({ 
            user: userWithoutPassword, 
            token,
            message: 'Login successful' 
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get user profile (protected route)
router.get('/profile', (req, res) => {
    try {
        // This would normally use middleware to verify token
        // For demo, we'll just return a message
        res.json({ message: 'Profile endpoint - requires authentication middleware' });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
