const express = require('express');
const router = express.Router();

// In-memory database (for demo purposes)
const notifications = [];

// Helper functions
const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2);

// Create notification
router.post('/', (req, res) => {
    try {
        const { userId, type, title, message, data, priority } = req.body;
        
        // Validation
        if (!userId || !type || !title || !message) {
            return res.status(400).json({ error: 'Required fields are missing' });
        }

        const validTypes = ['booking', 'payment', 'system', 'marketing', 'reminder'];
        if (!validTypes.includes(type)) {
            return res.status(400).json({ error: 'Invalid notification type' });
        }

        const validPriorities = ['low', 'medium', 'high', 'urgent'];
        if (!priority || !validPriorities.includes(priority)) {
            priority = 'medium'; // Default priority
        }

        const notification = {
            id: generateId(),
            userId,
            type,
            title,
            message,
            data: data || {},
            priority,
            read: false,
            createdAt: new Date().toISOString(),
            expiresAt: data.expiresAt || null
        };

        notifications.push(notification);
        
        res.status(201).json({ 
            notification, 
            message: 'Notification created successfully' 
        });
    } catch (error) {
        console.error('Create notification error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get user notifications
router.get('/user/:userId', (req, res) => {
    try {
        const { userId } = req.params;
        const { unreadOnly, limit = 50 } = req.query;
        
        let userNotifications = notifications.filter(n => n.userId === userId);
        
        // Filter by read status
        if (unreadOnly === 'true') {
            userNotifications = userNotifications.filter(n => !n.read);
        }
        
        // Filter expired notifications
        const now = new Date();
        userNotifications = userNotifications.filter(n => {
            if (!n.expiresAt) return true;
            return new Date(n.expiresAt) > now;
        });
        
        // Sort by priority and date
        const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 };
        userNotifications.sort((a, b) => {
            if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
                return priorityOrder[a.priority] - priorityOrder[b.priority];
            }
            return new Date(b.createdAt) - new Date(a.createdAt);
        });
        
        // Limit results
        const limitedNotifications = userNotifications.slice(0, parseInt(limit));
        
        res.json({ 
            notifications: limitedNotifications,
            total: userNotifications.length,
            unread: userNotifications.filter(n => !n.read).length
        });
    } catch (error) {
        console.error('Get user notifications error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Mark notification as read
router.put('/:id/read', (req, res) => {
    try {
        const { id } = req.params;
        
        const notificationIndex = notifications.findIndex(n => n.id === id);
        if (notificationIndex === -1) {
            return res.status(404).json({ error: 'Notification not found' });
        }

        notifications[notificationIndex].read = true;
        notifications[notificationIndex].readAt = new Date().toISOString();
        
        res.json({ 
            message: 'Notification marked as read',
            notification: notifications[notificationIndex]
        });
    } catch (error) {
        console.error('Mark notification as read error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Mark all notifications as read
router.put('/user/:userId/read-all', (req, res) => {
    try {
        const { userId } = req.params;
        
        const userNotifications = notifications.filter(n => n.userId === userId);
        const updatedCount = userNotifications.filter(n => !n.read).length;
        
        // Mark all as read
        userNotifications.forEach(notification => {
            if (!notification.read) {
                notification.read = true;
                notification.readAt = new Date().toISOString();
            }
        });
        
        res.json({ 
            message: `${updatedCount} notifications marked as read`
        });
    } catch (error) {
        console.error('Mark all notifications as read error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Delete notification
router.delete('/:id', (req, res) => {
    try {
        const { id } = req.params;
        
        const notificationIndex = notifications.findIndex(n => n.id === id);
        if (notificationIndex === -1) {
            return res.status(404).json({ error: 'Notification not found' });
        }

        const deletedNotification = notifications.splice(notificationIndex, 1)[0];
        
        res.json({ 
            message: 'Notification deleted successfully',
            notification: deletedNotification
        });
    } catch (error) {
        console.error('Delete notification error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get notification by ID
router.get('/:id', (req, res) => {
    try {
        const { id } = req.params;
        
        const notification = notifications.find(n => n.id === id);
        if (!notification) {
            return res.status(404).json({ error: 'Notification not found' });
        }
        
        res.json({ notification });
    } catch (error) {
        console.error('Get notification error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get all notifications (admin)
router.get('/', (req, res) => {
    try {
        const { userId, type, priority, read, limit = 100 } = req.query;
        
        let filteredNotifications = [...notifications];
        
        // Apply filters
        if (userId) {
            filteredNotifications = filteredNotifications.filter(n => n.userId === userId);
        }
        
        if (type) {
            filteredNotifications = filteredNotifications.filter(n => n.type === type);
        }
        
        if (priority) {
            filteredNotifications = filteredNotifications.filter(n => n.priority === priority);
        }
        
        if (read !== undefined) {
            filteredNotifications = filteredNotifications.filter(n => n.read === (read === 'true'));
        }
        
        // Sort by priority and date
        const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 };
        filteredNotifications.sort((a, b) => {
            if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
                return priorityOrder[a.priority] - priorityOrder[b.priority];
            }
            return new Date(b.createdAt) - new Date(a.createdAt);
        });
        
        // Limit results
        const limitedNotifications = filteredNotifications.slice(0, parseInt(limit));
        
        res.json({ 
            notifications: limitedNotifications,
            total: filteredNotifications.length
        });
    } catch (error) {
        console.error('Get all notifications error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Send notification (utility function)
router.post('/send', (req, res) => {
    try {
        const { userId, type, title, message, data, channels } = req.body;
        
        // Create notification
        const notification = {
            id: generateId(),
            userId,
            type,
            title,
            message,
            data: data || {},
            priority: data.priority || 'medium',
            read: false,
            createdAt: new Date().toISOString(),
            expiresAt: data.expiresAt || null
        };

        notifications.push(notification);
        
        // In a real app, this would send notifications via:
        // - Email
        // - SMS
        // - Push notifications
        // - WebSocket
        
        const channelsToSend = channels || ['in-app'];
        const results = {
            notification,
            sent: [],
            failed: []
        };
        
        channelsToSend.forEach(channel => {
            switch (channel) {
                case 'in-app':
                    // In-app notification is stored in database
                    results.sent.push(channel);
                    break;
                case 'email':
                    // Would send email notification
                    results.sent.push(channel);
                    break;
                case 'sms':
                    // Would send SMS notification
                    results.sent.push(channel);
                    break;
                case 'push':
                    // Would send push notification
                    results.sent.push(channel);
                    break;
                default:
                    results.failed.push(channel);
            }
        });
        
        res.json({ 
            message: 'Notification sent successfully',
            results
        });
    } catch (error) {
        console.error('Send notification error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get notification statistics
router.get('/stats', (req, res) => {
    try {
        const stats = {
            total: notifications.length,
            unread: notifications.filter(n => !n.read).length,
            byType: {},
            byPriority: {},
            byUser: {},
            recent: notifications.filter(n => {
                const createdAt = new Date(n.createdAt);
                const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
                return createdAt > sevenDaysAgo;
            }).length
        };
        
        // Calculate stats by type
        notifications.forEach(n => {
            stats.byType[n.type] = (stats.byType[n.type] || 0) + 1;
        });
        
        // Calculate stats by priority
        notifications.forEach(n => {
            stats.byPriority[n.priority] = (stats.byPriority[n.priority] || 0) + 1;
        });
        
        // Calculate stats by user
        notifications.forEach(n => {
            stats.byUser[n.userId] = (stats.byUser[n.userId] || 0) + 1;
        });
        
        res.json({ stats });
    } catch (error) {
        console.error('Get notification stats error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Clean up expired notifications
router.delete('/cleanup', (req, res) => {
    try {
        const now = new Date();
        const expiredNotifications = notifications.filter(n => {
            if (!n.expiresAt) return false;
            return new Date(n.expiresAt) <= now;
        });
        
        // Remove expired notifications
        expiredNotifications.forEach(expired => {
            const index = notifications.findIndex(n => n.id === expired.id);
            if (index !== -1) {
                notifications.splice(index, 1);
            }
        });
        
        res.json({ 
            message: `Cleaned up ${expiredNotifications.length} expired notifications`,
            deleted: expiredNotifications.length
        });
    } catch (error) {
        console.error('Cleanup notifications error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
