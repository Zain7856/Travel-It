const express = require('express');
const validator = require('validator');
const router = express.Router();

// In-memory database (for demo purposes)
const contacts = [];

// Helper functions
const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2);

// Submit contact form
router.post('/', (req, res) => {
    try {
        const { name, email, phone, subject, message } = req.body;
        
        // Validation
        if (!name || !email || !subject || !message) {
            return res.status(400).json({ error: 'Required fields are missing' });
        }

        if (!validator.isEmail(email)) {
            return res.status(400).json({ error: 'Invalid email format' });
        }

        if (name.length < 2 || name.length > 100) {
            return res.status(400).json({ error: 'Name must be between 2 and 100 characters' });
        }

        if (message.length < 10 || message.length > 1000) {
            return res.status(400).json({ error: 'Message must be between 10 and 1000 characters' });
        }

        // Validate subject
        const validSubjects = ['booking', 'support', 'feedback', 'partnership', 'other'];
        if (!validSubjects.includes(subject)) {
            return res.status(400).json({ error: 'Invalid subject' });
        }

        const contact = {
            id: generateId(),
            name: validator.escape(name),
            email: validator.escape(email),
            phone: phone ? validator.escape(phone) : '',
            subject,
            message: validator.escape(message),
            status: 'pending',
            createdAt: new Date().toISOString()
        };

        contacts.push(contact);
        
        res.status(201).json({ 
            message: 'Contact form submitted successfully',
            contactId: contact.id
        });
    } catch (error) {
        console.error('Contact error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get all contacts (admin)
router.get('/', (req, res) => {
    try {
        res.json({ contacts });
    } catch (error) {
        console.error('Get contacts error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get contact by ID (admin)
router.get('/:id', (req, res) => {
    try {
        const { id } = req.params;
        const contact = contacts.find(c => c.id === id);
        
        if (!contact) {
            return res.status(404).json({ error: 'Contact not found' });
        }
        
        res.json({ contact });
    } catch (error) {
        console.error('Get contact error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Update contact status (admin)
router.put('/:id', (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        
        const validStatuses = ['pending', 'in-progress', 'resolved', 'closed'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ error: 'Invalid status' });
        }
        
        const contactIndex = contacts.findIndex(c => c.id === id);
        if (contactIndex === -1) {
            return res.status(404).json({ error: 'Contact not found' });
        }

        contacts[contactIndex].status = status;
        contacts[contactIndex].updatedAt = new Date().toISOString();
        
        res.json({ 
            contact: contacts[contactIndex], 
            message: 'Contact updated successfully' 
        });
    } catch (error) {
        console.error('Update contact error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
