const validator = require('validator');
const nodemailer = require('nodemailer');

class ContactService {
    constructor() {
        this.contacts = []; // In-memory storage (for demo)
        this.setupEmailTransporter();
    }

    // Setup email transporter
    setupEmailTransporter() {
        try {
            this.transporter = nodemailer.createTransport({
                host: process.env.EMAIL_HOST,
                port: process.env.EMAIL_PORT,
                secure: false,
                auth: {
                    user: process.env.EMAIL_USER,
                    pass: process.env.EMAIL_PASS
                }
            });
        } catch (error) {
            console.log('Email service not configured:', error.message);
            this.transporter = null;
        }
    }

    // Submit contact form
    async submitContact(contactData) {
        const { name, email, phone, subject, message } = contactData;

        // Validation
        if (!name || !email || !subject || !message) {
            throw new Error('Required fields are missing');
        }

        if (!validator.isEmail(email)) {
            throw new Error('Invalid email format');
        }

        if (name.length < 2 || name.length > 100) {
            throw new Error('Name must be between 2 and 100 characters');
        }

        if (message.length < 10 || message.length > 1000) {
            throw new Error('Message must be between 10 and 1000 characters');
        }

        // Validate subject
        const validSubjects = ['booking', 'support', 'feedback', 'partnership', 'other'];
        if (!validSubjects.includes(subject)) {
            throw new Error('Invalid subject');
        }

        const contact = {
            id: this.generateId(),
            name: validator.escape(name),
            email: validator.escape(email),
            phone: phone ? validator.escape(phone) : '',
            subject,
            message: validator.escape(message),
            status: 'pending',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        this.contacts.push(contact);

        // Send email notification (if configured)
        try {
            await this.sendNotificationEmail(contact);
        } catch (error) {
            console.log('Failed to send email notification:', error.message);
            // Don't throw error, just log it
        }

        return contact;
    }

    // Get all contacts
    getAllContacts() {
        return this.contacts;
    }

    // Get contact by ID
    getContactById(contactId) {
        const contact = this.contacts.find(c => c.id === contactId);
        if (!contact) {
            throw new Error('Contact not found');
        }
        return contact;
    }

    // Update contact status
    updateContactStatus(contactId, status) {
        const validStatuses = ['pending', 'in-progress', 'resolved', 'closed'];
        if (!validStatuses.includes(status)) {
            throw new Error('Invalid status');
        }

        const contactIndex = this.contacts.findIndex(c => c.id === contactId);
        if (contactIndex === -1) {
            throw new Error('Contact not found');
        }

        this.contacts[contactIndex].status = status;
        this.contacts[contactIndex].updatedAt = new Date().toISOString();
        
        return this.contacts[contactIndex];
    }

    // Delete contact
    deleteContact(contactId) {
        const contactIndex = this.contacts.findIndex(c => c.id === contactId);
        if (contactIndex === -1) {
            throw new Error('Contact not found');
        }

        const deletedContact = this.contacts.splice(contactIndex, 1)[0];
        return deletedContact;
    }

    // Get contact statistics
    getContactStats() {
        const stats = {
            total: this.contacts.length,
            pending: this.contacts.filter(c => c.status === 'pending').length,
            inProgress: this.contacts.filter(c => c.status === 'in-progress').length,
            resolved: this.contacts.filter(c => c.status === 'resolved').length,
            closed: this.contacts.filter(c => c.status === 'closed').length,
            bySubject: {},
            thisMonth: this.contacts.filter(c => {
                const contactDate = new Date(c.createdAt);
                const now = new Date();
                return contactDate.getMonth() === now.getMonth() && 
                       contactDate.getFullYear() === now.getFullYear();
            }).length
        };

        // Calculate stats by subject
        this.contacts.forEach(contact => {
            stats.bySubject[contact.subject] = (stats.bySubject[contact.subject] || 0) + 1;
        });

        return stats;
    }

    // Search contacts
    searchContacts(criteria) {
        let results = [...this.contacts];

        if (criteria.status) {
            results = results.filter(c => c.status === criteria.status);
        }

        if (criteria.subject) {
            results = results.filter(c => c.subject === criteria.subject);
        }

        if (criteria.name) {
            results = results.filter(c => 
                c.name.toLowerCase().includes(criteria.name.toLowerCase())
            );
        }

        if (criteria.email) {
            results = results.filter(c => c.email === criteria.email);
        }

        if (criteria.dateFrom) {
            const fromDate = new Date(criteria.dateFrom);
            results = results.filter(c => new Date(c.createdAt) >= fromDate);
        }

        if (criteria.dateTo) {
            const toDate = new Date(criteria.dateTo);
            results = results.filter(c => new Date(c.createdAt) <= toDate);
        }

        return results;
    }

    // Send notification email
    async sendNotificationEmail(contact) {
        if (!this.transporter) {
            throw new Error('Email service not configured');
        }

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER, // Send to admin
            subject: `New Contact Form Submission: ${contact.subject}`,
            html: `
                <h2>New Contact Form Submission</h2>
                <p><strong>Name:</strong> ${contact.name}</p>
                <p><strong>Email:</strong> ${contact.email}</p>
                <p><strong>Phone:</strong> ${contact.phone || 'Not provided'}</p>
                <p><strong>Subject:</strong> ${contact.subject}</p>
                <p><strong>Message:</strong></p>
                <p>${contact.message}</p>
                <p><strong>Submitted:</strong> ${new Date(contact.createdAt).toLocaleString()}</p>
                <p><strong>Contact ID:</strong> ${contact.id}</p>
            `
        };

        await this.transporter.sendMail(mailOptions);
    }

    // Send auto-reply to user
    async sendAutoReply(contact) {
        if (!this.transporter) {
            throw new Error('Email service not configured');
        }

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: contact.email,
            subject: 'Thank you for contacting Travel',
            html: `
                <h2>Thank you for contacting Travel!</h2>
                <p>Dear ${contact.name},</p>
                <p>We have received your message regarding "${contact.subject}" and will get back to you within 24 hours.</p>
                <p>Your message:</p>
                <blockquote>${contact.message}</blockquote>
                <p>If you have any urgent questions, please don't hesitate to call us at +1 (555) 123-4567.</p>
                <p>Best regards,<br>The Travel Team</p>
            `
        };

        await this.transporter.sendMail(mailOptions);
    }

    // Helper method
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }
}

module.exports = new ContactService();
