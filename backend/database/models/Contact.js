const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
        maxlength: 100
    },
    phone: {
        type: String,
        trim: true,
        maxlength: 20
    },
    subject: {
        type: String,
        required: true,
        enum: ['booking', 'support', 'feedback', 'partnership', 'other']
    },
    message: {
        type: String,
        required: true,
        trim: true,
        maxlength: 1000
    },
    status: {
        type: String,
        enum: ['pending', 'in-progress', 'resolved', 'closed'],
        default: 'pending'
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high', 'urgent'],
        default: 'medium'
    },
    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    response: {
        content: String,
        respondedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        respondedAt: Date,
        method: {
            type: String,
            enum: ['email', 'phone', 'chat'],
            default: 'email'
        }
    },
    tags: [{
        type: String,
        trim: true
    }],
    internalNotes: [{
        content: String,
        author: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        createdAt: {
            type: Date,
            default: Date.now
        }
    }],
    metadata: {
        userAgent: String,
        ipAddress: String,
        referrer: String,
        source: {
            type: String,
            enum: ['website', 'email', 'phone', 'social', 'other'],
            default: 'website'
        },
        campaign: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

// Indexes
contactSchema.index({ email: 1 });
contactSchema.index({ status: 1 });
contactSchema.index({ subject: 1 });
contactSchema.index({ createdAt: -1 });
contactSchema.index({ priority: 1 });

// Pre-save middleware
contactSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

// Static methods
contactSchema.statics.findByStatus = function(status) {
    return this.find({ status }).sort({ createdAt: -1 });
};

contactSchema.statics.findBySubject = function(subject) {
    return this.find({ subject }).sort({ createdAt: -1 });
};

contactSchema.statics.findByPriority = function(priority) {
    return this.find({ priority }).sort({ createdAt: -1 });
};

contactSchema.statics.findUnassigned = function() {
    return this.find({ assignedTo: { $exists: false } }).sort({ createdAt: -1 });
};

contactSchema.statics.getStats = function() {
    return this.aggregate([
        {
            $group: {
                _id: '$status',
                count: { $sum: 1 }
            }
        },
        {
            $group: {
                _id: null,
                stats: {
                    $push: {
                        k: '$_id',
                        v: '$count'
                    }
                }
            }
        }
    ]);
};

// Instance methods
contactSchema.methods.updateStatus = function(newStatus) {
    this.status = newStatus;
    this.updatedAt = new Date();
    return this.save();
};

contactSchema.methods.assignTo = function(userId) {
    this.assignedTo = userId;
    this.updatedAt = new Date();
    return this.save();
};

contactSchema.methods.addResponse = function(content, respondedBy, method = 'email') {
    this.response = {
        content,
        respondedBy,
        respondedAt: new Date(),
        method
    };
    this.status = 'resolved';
    this.updatedAt = new Date();
    return this.save();
};

contactSchema.methods.addInternalNote = function(content, author) {
    this.internalNotes.push({
        content,
        author,
        createdAt: new Date()
    });
    return this.save();
};

contactSchema.methods.addTag = function(tag) {
    if (!this.tags.includes(tag)) {
        this.tags.push(tag);
        this.updatedAt = new Date();
        return this.save();
    }
    return this;
};

const Contact = mongoose.model('Contact', contactSchema);

module.exports = Contact;
