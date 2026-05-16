const fs = require('fs');
const path = require('path');

console.log('🔧 Fixing backend setup...\n');

// Create required directories
const directories = [
    'uploads',
    'uploads/admin',
    'uploads/employee',
    'uploads/resumes'
];

directories.forEach(dir => {
    const dirPath = path.join(__dirname, dir);
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
        console.log(`✅ Created directory: ${dir}`);
    } else {
        console.log(`✓ Directory exists: ${dir}`);
    }
});

console.log('\n✅ All directories created successfully!\n');
console.log('🚀 Starting server...\n');

// Start the server
require('./server.js');
