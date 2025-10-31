#!/usr/bin/env node

/**
 * Password Hash Generator for Ginger & Co. Admin Panel
 *
 * Usage: node scripts/generate-password.js <password>
 * Example: node scripts/generate-password.js MySecurePassword123
 */

const bcrypt = require('bcryptjs');

const password = process.argv[2];

if (!password) {
    console.error('\nError: Please provide a password to hash\n');
    console.log('Usage: node scripts/generate-password.js <password>');
    console.log('Example: node scripts/generate-password.js MySecurePassword123\n');
    process.exit(1);
}

// Generate hash with salt rounds of 10
const saltRounds = 10;
const hash = bcrypt.hashSync(password, saltRounds);

console.log('\n=================================');
console.log('Password Hash Generated');
console.log('=================================\n');
console.log('Original Password:', password);
console.log('\nHashed Password:');
console.log(hash);
console.log('\n=================================\n');
console.log('Copy the hashed password above and paste it into data/users.json');
console.log('under the "password" field for your admin user.\n');
