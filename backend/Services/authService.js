const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const validator = require('validator');

class AuthService {
    constructor() {
        this.users = []; // In-memory storage (for demo)
    }

    // Register new user
    async register(userData) {
        const { firstName, lastName, email, password } = userData;

        // Validation
        if (!firstName || !lastName || !email || !password) {
            throw new Error('All fields are required');
        }

        if (!validator.isEmail(email)) {
            throw new Error('Invalid email format');
        }

        if (password.length < 6) {
            throw new Error('Password must be at least 6 characters long');
        }

        // Check if user already exists
        if (this.findUserByEmail(email)) {
            throw new Error('User already exists');
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = {
            id: this.generateId(),
            firstName: validator.escape(firstName),
            lastName: validator.escape(lastName),
            email: validator.escape(email),
            password: hashedPassword,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        this.users.push(user);
        
        // Generate token
        const token = this.generateToken(user.id);

        // Return user without password
        const { password: _, ...userWithoutPassword } = user;
        return { user: userWithoutPassword, token };
    }

    // Login user
    async login(email, password) {
        // Validation
        if (!email || !password) {
            throw new Error('Email and password are required');
        }

        if (!validator.isEmail(email)) {
            throw new Error('Invalid email format');
        }

        // Find user
        const user = this.findUserByEmail(email);
        if (!user) {
            throw new Error('Invalid credentials');
        }

        // Check password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new Error('Invalid credentials');
        }

        // Generate token
        const token = this.generateToken(user.id);

        // Return user without password
        const { password: _, ...userWithoutPassword } = user;
        return { user: userWithoutPassword, token };
    }

    // Verify token
    verifyToken(token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            return decoded;
        } catch (error) {
            throw new Error('Invalid token');
        }
    }

    // Get user by ID
    getUserById(userId) {
        const user = this.users.find(u => u.id === userId);
        if (!user) {
            throw new Error('User not found');
        }
        
        // Return user without password
        const { password: _, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }

    // Update user profile
    updateProfile(userId, updateData) {
        const userIndex = this.users.findIndex(u => u.id === userId);
        if (userIndex === -1) {
            throw new Error('User not found');
        }

        const user = this.users[userIndex];
        
        // Update allowed fields
        if (updateData.firstName) {
            user.firstName = validator.escape(updateData.firstName);
        }
        if (updateData.lastName) {
            user.lastName = validator.escape(updateData.lastName);
        }
        if (updateData.phone) {
            user.phone = validator.escape(updateData.phone);
        }
        
        user.updatedAt = new Date().toISOString();
        
        // Return user without password
        const { password: _, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }

    // Change password
    async changePassword(userId, currentPassword, newPassword) {
        const user = this.users.find(u => u.id === userId);
        if (!user) {
            throw new Error('User not found');
        }

        // Verify current password
        const isCurrentPasswordValid = await bcrypt.compare(currentPassword, user.password);
        if (!isCurrentPasswordValid) {
            throw new Error('Current password is incorrect');
        }

        // Validate new password
        if (newPassword.length < 6) {
            throw new Error('New password must be at least 6 characters long');
        }

        // Hash new password
        user.password = await bcrypt.hash(newPassword, 10);
        user.updatedAt = new Date().toISOString();

        return { message: 'Password changed successfully' };
    }

    // Helper methods
    findUserByEmail(email) {
        return this.users.find(user => user.email === email);
    }

    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    generateToken(userId) {
        return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
    }
}

module.exports = new AuthService();
