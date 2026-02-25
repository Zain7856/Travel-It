const express = require('express');
const router = express.Router();

// In-memory database (for demo purposes)
const users = [];

// Helper functions
const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2);
const findUserByEmail = (email) => users.find(user => user.email === email);

// Get user profile
router.get('/profile/:userId', (req, res) => {
    try {
        const { userId } = req.params;
        
        const user = users.find(u => u.id === userId);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        
        // Return user without password
        const { password, ...userWithoutPassword } = user;
        res.json({ user: userWithoutPassword });
    } catch (error) {
        console.error('Get user profile error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Update user profile
router.put('/profile/:userId', (req, res) => {
    try {
        const { userId } = req.params;
        const updateData = req.body;
        
        const userIndex = users.findIndex(u => u.id === userId);
        if (userIndex === -1) {
            return res.status(404).json({ error: 'User not found' });
        }

        const user = users[userIndex];
        
        // Update allowed fields
        if (updateData.firstName) {
            user.firstName = updateData.firstName;
        }
        if (updateData.lastName) {
            user.lastName = updateData.lastName;
        }
        if (updateData.phone) {
            user.phone = updateData.phone;
        }
        if (updateData.avatar) {
            user.avatar = updateData.avatar;
        }
        
        user.updatedAt = new Date().toISOString();
        
        // Return user without password
        const { password, ...userWithoutPassword } = user;
        res.json({ 
            user: userWithoutPassword, 
            message: 'Profile updated successfully' 
        });
    } catch (error) {
        console.error('Update profile error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get user bookings
router.get('/:userId/bookings', (req, res) => {
    try {
        const { userId } = req.params;
        
        const user = users.find(u => u.id === userId);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        
        // This would normally query the booking database
        // For demo, we'll return a message
        res.json({ 
            message: 'User bookings - would query booking database',
            userEmail: user.email 
        });
    } catch (error) {
        console.error('Get user bookings error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Delete user account
router.delete('/:userId', (req, res) => {
    try {
        const { userId } = req.params;
        
        const userIndex = users.findIndex(u => u.id === userId);
        if (userIndex === -1) {
            return res.status(404).json({ error: 'User not found' });
        }

        users.splice(userIndex, 1);
        
        res.json({ message: 'User account deleted successfully' });
    } catch (error) {
        console.error('Delete user error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get all users (admin)
router.get('/', (req, res) => {
    try {
        // Return users without passwords
        const usersWithoutPasswords = users.map(user => {
            const { password, ...userWithoutPassword } = user;
            return userWithoutPassword;
        });
        
        res.json({ users: usersWithoutPasswords });
    } catch (error) {
        console.error('Get all users error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// User statistics
router.get('/stats', (req, res) => {
    try {
        const stats = {
            total: users.length,
            active: users.filter(u => u.isActive !== false).length,
            verified: users.filter(u => u.isVerified === true).length,
            recent: users.filter(u => {
                const createdAt = new Date(u.createdAt);
                const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
                return createdAt > thirtyDaysAgo;
            }).length
        };
        
        res.json({ stats });
    } catch (error) {
        console.error('Get user stats error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
