const mongoose = require('mongoose');
const Admin = require('./models/Admin');
require('dotenv').config();

const createAdminNow = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/a3digital');
        console.log('Connected to MongoDB');
        
        // Delete existing admin if any
        await Admin.deleteMany({ username: 'admin' });
        
        const adminData = {
            username: 'admin',
            email: 'admin@a3digital.com',
            password: 'admin123456',
            role: 'super-admin',
            isActive: true
        };

        const admin = new Admin(adminData);
        await admin.save();
        
        console.log('\n✅ Admin created successfully!');
        console.log('================================');
        console.log('Username: admin');
        console.log('Password: admin123456');
        console.log('================================\n');
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
};

createAdminNow();
