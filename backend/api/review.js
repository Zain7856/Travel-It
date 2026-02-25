const express = require('express');
const router = express.Router();

// In-memory database (for demo purposes)
const reviews = [];

// Helper functions
const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2);

// Create review
router.post('/', (req, res) => {
    try {
        const { destinationId, userId, rating, title, comment } = req.body;
        
        // Validation
        if (!destinationId || !userId || !rating || !title || !comment) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        if (rating < 1 || rating > 5) {
            return res.status(400).json({ error: 'Rating must be between 1 and 5' });
        }

        if (title.length < 3 || title.length > 200) {
            return res.status(400).json({ error: 'Title must be between 3 and 200 characters' });
        }

        if (comment.length < 10 || comment.length > 1000) {
            return res.status(400).json({ error: 'Comment must be between 10 and 1000 characters' });
        }

        const review = {
            id: generateId(),
            destinationId,
            userId,
            rating: parseInt(rating),
            title: title.trim(),
            comment: comment.trim(),
            status: 'pending', // pending, approved, rejected
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        reviews.push(review);
        
        res.status(201).json({ 
            review, 
            message: 'Review submitted successfully. It will be visible after approval.' 
        });
    } catch (error) {
        console.error('Create review error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get reviews by destination
router.get('/destination/:destinationId', (req, res) => {
    try {
        const { destinationId } = req.params;
        
        const destinationReviews = reviews.filter(r => 
            r.destinationId === destinationId && r.status === 'approved'
        );
        
        // Calculate average rating
        const averageRating = destinationReviews.length > 0
            ? destinationReviews.reduce((sum, r) => sum + r.rating, 0) / destinationReviews.length
            : 0;

        res.json({ 
            reviews: destinationReviews,
            total: destinationReviews.length,
            averageRating: Math.round(averageRating * 10) / 10
        });
    } catch (error) {
        console.error('Get destination reviews error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get reviews by user
router.get('/user/:userId', (req, res) => {
    try {
        const { userId } = req.params;
        
        const userReviews = reviews.filter(r => r.userId === userId);
        
        res.json({ reviews: userReviews });
    } catch (error) {
        console.error('Get user reviews error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get all reviews (admin)
router.get('/', (req, res) => {
    try {
        const { status, destinationId, userId } = req.query;
        
        let filteredReviews = [...reviews];
        
        if (status) {
            filteredReviews = filteredReviews.filter(r => r.status === status);
        }
        
        if (destinationId) {
            filteredReviews = filteredReviews.filter(r => r.destinationId === destinationId);
        }
        
        if (userId) {
            filteredReviews = filteredReviews.filter(r => r.userId === userId);
        }
        
        res.json({ reviews: filteredReviews });
    } catch (error) {
        console.error('Get all reviews error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get review by ID
router.get('/:id', (req, res) => {
    try {
        const { id } = req.params;
        
        const review = reviews.find(r => r.id === id);
        if (!review) {
            return res.status(404).json({ error: 'Review not found' });
        }
        
        res.json({ review });
    } catch (error) {
        console.error('Get review error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Update review status (admin)
router.put('/:id/status', (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        
        const validStatuses = ['pending', 'approved', 'rejected'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ error: 'Invalid status' });
        }
        
        const reviewIndex = reviews.findIndex(r => r.id === id);
        if (reviewIndex === -1) {
            return res.status(404).json({ error: 'Review not found' });
        }

        reviews[reviewIndex].status = status;
        reviews[reviewIndex].updatedAt = new Date().toISOString();
        
        res.json({ 
            review: reviews[reviewIndex], 
            message: `Review status updated to ${status}` 
        });
    } catch (error) {
        console.error('Update review status error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Update review content
router.put('/:id', (req, res) => {
    try {
        const { id } = req.params;
        const { rating, title, comment } = req.body;
        
        const reviewIndex = reviews.findIndex(r => r.id === id);
        if (reviewIndex === -1) {
            return res.status(404).json({ error: 'Review not found' });
        }

        const review = reviews[reviewIndex];
        
        // Update fields if provided
        if (rating !== undefined) {
            if (rating < 1 || rating > 5) {
                return res.status(400).json({ error: 'Rating must be between 1 and 5' });
            }
            review.rating = parseInt(rating);
        }
        
        if (title !== undefined) {
            if (title.length < 3 || title.length > 200) {
                return res.status(400).json({ error: 'Title must be between 3 and 200 characters' });
            }
            review.title = title.trim();
        }
        
        if (comment !== undefined) {
            if (comment.length < 10 || comment.length > 1000) {
                return res.status(400).json({ error: 'Comment must be between 10 and 1000 characters' });
            }
            review.comment = comment.trim();
        }
        
        review.updatedAt = new Date().toISOString();
        
        res.json({ 
            review, 
            message: 'Review updated successfully' 
        });
    } catch (error) {
        console.error('Update review error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Delete review
router.delete('/:id', (req, res) => {
    try {
        const { id } = req.params;
        
        const reviewIndex = reviews.findIndex(r => r.id === id);
        if (reviewIndex === -1) {
            return res.status(404).json({ error: 'Review not found' });
        }

        const deletedReview = reviews.splice(reviewIndex, 1)[0];
        
        res.json({ 
            message: 'Review deleted successfully',
            review: deletedReview
        });
    } catch (error) {
        console.error('Delete review error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get review statistics
router.get('/stats', (req, res) => {
    try {
        const stats = {
            total: reviews.length,
            pending: reviews.filter(r => r.status === 'pending').length,
            approved: reviews.filter(r => r.status === 'approved').length,
            rejected: reviews.filter(r => r.status === 'rejected').length,
            averageRating: reviews.length > 0 
                ? Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length) * 10) / 10
                : 0,
            ratingDistribution: {
                5: reviews.filter(r => r.rating === 5).length,
                4: reviews.filter(r => r.rating === 4).length,
                3: reviews.filter(r => r.rating === 3).length,
                2: reviews.filter(r => r.rating === 2).length,
                1: reviews.filter(r => r.rating === 1).length
            },
            recent: reviews.filter(r => {
                const createdAt = new Date(r.createdAt);
                const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
                return createdAt > sevenDaysAgo;
            }).length
        };
        
        res.json({ stats });
    } catch (error) {
        console.error('Get review stats error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Search reviews
router.post('/search', (req, res) => {
    try {
        const { query, filters } = req.body;
        
        if (!query) {
            return res.status(400).json({ error: 'Search query is required' });
        }
        
        let results = reviews.filter(r => 
            r.title.toLowerCase().includes(query.toLowerCase()) ||
            r.comment.toLowerCase().includes(query.toLowerCase())
        );
        
        // Apply additional filters
        if (filters) {
            if (filters.rating) {
                results = results.filter(r => r.rating === filters.rating);
            }
            if (filters.status) {
                results = results.filter(r => r.status === filters.status);
            }
            if (filters.destinationId) {
                results = results.filter(r => r.destinationId === filters.destinationId);
            }
            if (filters.userId) {
                results = results.filter(r => r.userId === filters.userId);
            }
        }
        
        res.json({ reviews: results, total: results.length });
    } catch (error) {
        console.error('Search reviews error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
