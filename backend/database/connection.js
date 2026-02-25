const mongoose = require('mongoose');

class DatabaseConnection {
    constructor() {
        this.isConnected = false;
    }

    // Connect to database
    async connect() {
        try {
            const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/travel_db';
            
            await mongoose.connect(mongoURI, {
                useNewUrlParser: true,
                useUnifiedTopology: true
            });

            this.isConnected = true;
            console.log('✅ Connected to MongoDB database');

            // Handle connection events
            mongoose.connection.on('error', (err) => {
                console.error('❌ MongoDB connection error:', err);
                this.isConnected = false;
            });

            mongoose.connection.on('disconnected', () => {
                console.log('❌ MongoDB disconnected');
                this.isConnected = false;
            });

            mongoose.connection.on('reconnected', () => {
                console.log('✅ MongoDB reconnected');
                this.isConnected = true;
            });

        } catch (error) {
            console.error('❌ Failed to connect to MongoDB:', error.message);
            console.log('🔄 Using in-memory storage for demo purposes');
            
            // For demo purposes, we'll use in-memory storage
            this.isConnected = false;
        }
    }

    // Disconnect from database
    async disconnect() {
        try {
            await mongoose.disconnect();
            console.log('✅ Disconnected from MongoDB');
        } catch (error) {
            console.error('❌ Error disconnecting from MongoDB:', error.message);
        }
    }

    // Get connection status
    getConnectionStatus() {
        return this.isConnected;
    }

    // Graceful shutdown
    async gracefulShutdown() {
        console.log('🔄 Shutting down database connection...');
        await this.disconnect();
        process.exit(0);
    }
}

module.exports = new DatabaseConnection();
