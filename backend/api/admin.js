const express = require('express');
const router = express.Router();

// Middleware for admin authentication (simplified for demo)
const adminAuth = (req, res, next) => {
    // In a real app, this would verify JWT token and admin role
    const adminToken = req.headers['admin-token'];
    if (!adminToken || adminToken !== 'demo-admin-token') {
        return res.status(401).json({ error: 'Unauthorized - Admin access required' });
    }
    next();
};

// Get dashboard statistics
router.get('/dashboard', adminAuth, (req, res) => {
    try {
        // This would normally query the database
        const stats = {
            totalUsers: 1250,
            totalBookings: 3420,
            totalRevenue: 2847650,
            pendingBookings: 45,
            pendingContacts: 12,
            recentBookings: 23,
            recentContacts: 8,
            topDestinations: [
                { destination: 'Paris', bookings: 890 },
                { destination: 'Dubai', bookings: 756 },
                { destination: 'Santorini', bookings: 623 },
                { destination: 'Rome', bookings: 545 },
                { destination: 'Bali', bookings: 432 }
            ],
            topPackages: [
                { package: 'Premium', bookings: 1456 },
                { package: 'Economy', bookings: 1234 },
                { package: 'VIP', bookings: 730 }
            ],
            monthlyRevenue: [
                { month: 'Jan', revenue: 234500 },
                { month: 'Feb', revenue: 312800 },
                { month: 'Mar', revenue: 289600 },
                { month: 'Apr', revenue: 356200 },
                { month: 'May', revenue: 423100 },
                { month: 'Jun', revenue: 389400 }
            ]
        };
        
        res.json({ stats });
    } catch (error) {
        console.error('Dashboard stats error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get all bookings (admin)
router.get('/bookings', adminAuth, (req, res) => {
    try {
        // This would normally query the booking database
        const mockBookings = [
            {
                id: 'BK123456',
                user: 'John Doe',
                email: 'john@example.com',
                destination: 'Paris',
                package: 'Premium',
                totalPrice: '$1999',
                status: 'confirmed',
                createdAt: '2024-01-15T10:30:00Z'
            },
            {
                id: 'BK123457',
                user: 'Jane Smith',
                email: 'jane@example.com',
                destination: 'Dubai',
                package: 'VIP',
                totalPrice: '$3999',
                status: 'pending',
                createdAt: '2024-01-15T14:20:00Z'
            }
        ];
        
        res.json({ bookings: mockBookings });
    } catch (error) {
        console.error('Get all bookings error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get all contacts (admin)
router.get('/contacts', adminAuth, (req, res) => {
    try {
        // This would normally query the contact database
        const mockContacts = [
            {
                id: 'CT123456',
                name: 'Alice Johnson',
                email: 'alice@example.com',
                subject: 'booking',
                message: 'I need help with my booking to Paris',
                status: 'pending',
                createdAt: '2024-01-15T09:15:00Z'
            },
            {
                id: 'CT123457',
                name: 'Bob Wilson',
                email: 'bob@example.com',
                subject: 'support',
                message: 'I have a question about the VIP package',
                status: 'in-progress',
                createdAt: '2024-01-15T11:45:00Z'
            }
        ];
        
        res.json({ contacts: mockContacts });
    } catch (error) {
        console.error('Get all contacts error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get all users (admin)
router.get('/users', adminAuth, (req, res) => {
    try {
        // This would normally query the user database
        const mockUsers = [
            {
                id: 'USR123456',
                firstName: 'John',
                lastName: 'Doe',
                email: 'john@example.com',
                isActive: true,
                isVerified: true,
                createdAt: '2024-01-10T08:00:00Z'
            },
            {
                id: 'USR123457',
                firstName: 'Jane',
                lastName: 'Smith',
                email: 'jane@example.com',
                isActive: true,
                isVerified: false,
                createdAt: '2024-01-12T14:30:00Z'
            }
        ];
        
        res.json({ users: mockUsers });
    } catch (error) {
        console.error('Get all users error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Update booking status (admin)
router.put('/bookings/:id/status', adminAuth, (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        
        const validStatuses = ['confirmed', 'pending', 'cancelled', 'completed'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ error: 'Invalid status' });
        }
        
        // This would normally update the booking in database
        res.json({ 
            message: `Booking ${id} status updated to ${status}`,
            bookingId: id,
            newStatus: status
        });
    } catch (error) {
        console.error('Update booking status error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Update contact status (admin)
router.put('/contacts/:id/status', adminAuth, (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        
        const validStatuses = ['pending', 'in-progress', 'resolved', 'closed'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ error: 'Invalid status' });
        }
        
        // This would normally update the contact in database
        res.json({ 
            message: `Contact ${id} status updated to ${status}`,
            contactId: id,
            newStatus: status
        });
    } catch (error) {
        console.error('Update contact status error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Delete user (admin)
router.delete('/users/:id', adminAuth, (req, res) => {
    try {
        const { id } = req.params;
        
        // This would normally delete the user from database
        res.json({ 
            message: `User ${id} deleted successfully`,
            userId: id
        });
    } catch (error) {
        console.error('Delete user error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get system health
router.get('/health', (req, res) => {
    try {
        const health = {
            status: 'healthy',
            timestamp: new Date().toISOString(),
            uptime: process.uptime(),
            memory: process.memoryUsage(),
            version: '1.0.0',
            environment: process.env.NODE_ENV || 'development',
            database: 'connected', // This would check actual DB connection
            apis: {
                auth: 'operational',
                booking: 'operational',
                contact: 'operational',
                package: 'operational',
                destination: 'operational',
                user: 'operational',
                admin: 'operational'
            }
        };
        
        res.json({ health });
    } catch (error) {
        console.error('Health check error:', error);
        res.status(500).json({ 
            status: 'unhealthy',
            error: error.message 
        });
    }
});

// Get system logs (admin)
router.get('/logs', adminAuth, (req, res) => {
    try {
        // This would normally read from log files
        const mockLogs = [
            {
                timestamp: '2024-01-15T10:30:00Z',
                level: 'info',
                message: 'User john@example.com registered successfully',
                ip: '192.168.1.100'
            },
            {
                timestamp: '2024-01-15T11:45:00Z',
                level: 'info',
                message: 'New booking created: BK123456',
                ip: '192.168.1.100'
            },
            {
                timestamp: '2024-01-15T14:20:00Z',
                level: 'warning',
                message: 'Failed payment attempt for booking BK123457',
                ip: '192.168.1.101'
            }
        ];
        
        res.json({ logs: mockLogs });
    } catch (error) {
        console.error('Get logs error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Export data (admin)
router.get('/export/:type', adminAuth, (req, res) => {
    try {
        const { type } = req.params;
        
        switch (type) {
            case 'users':
                // This would normally export user data to CSV/Excel
                res.json({ 
                    message: 'User export functionality',
                    format: 'csv',
                    filename: 'users_export.csv'
                });
                break;
            case 'bookings':
                // This would normally export booking data to CSV/Excel
                res.json({ 
                    message: 'Booking export functionality',
                    format: 'csv',
                    filename: 'bookings_export.csv'
                });
                break;
            case 'contacts':
                // This would normally export contact data to CSV/Excel
                res.json({ 
                    message: 'Contact export functionality',
                    format: 'csv',
                    filename: 'contacts_export.csv'
                });
                break;
            default:
                res.status(400).json({ error: 'Invalid export type' });
        }
    } catch (error) {
        console.error('Export data error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
