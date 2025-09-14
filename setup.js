#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

async function setup() {
  console.log('🏨 Welcome to Comfort Stay & PG Setup!');
  console.log('This script will help you configure your website.\n');

  try {
    // Get Firebase configuration
    console.log('📋 Firebase Configuration:');
    const firebaseApiKey = await question('Enter your Firebase API Key: ');
    const firebaseAuthDomain = await question('Enter your Firebase Auth Domain: ');
    const firebaseProjectId = await question('Enter your Firebase Project ID: ');
    const firebaseStorageBucket = await question('Enter your Firebase Storage Bucket: ');
    const firebaseMessagingSenderId = await question('Enter your Firebase Messaging Sender ID: ');
    const firebaseAppId = await question('Enter your Firebase App ID: ');

    // Get contact information
    console.log('\n📞 Contact Information:');
    const contactPhone = await question('Enter your phone number (e.g., +919876543210): ');
    const contactEmail = await question('Enter your email address: ');
    const contactAddress = await question('Enter your address: ');

    // Create .env file
    const envContent = `# Firebase Configuration
REACT_APP_FIREBASE_API_KEY=${firebaseApiKey}
REACT_APP_FIREBASE_AUTH_DOMAIN=${firebaseAuthDomain}
REACT_APP_FIREBASE_PROJECT_ID=${firebaseProjectId}
REACT_APP_FIREBASE_STORAGE_BUCKET=${firebaseStorageBucket}
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=${firebaseMessagingSenderId}
REACT_APP_FIREBASE_APP_ID=${firebaseAppId}

# Contact Information
REACT_APP_CONTACT_PHONE=${contactPhone}
REACT_APP_CONTACT_EMAIL=${contactEmail}
REACT_APP_CONTACT_ADDRESS=${contactAddress}
`;

    fs.writeFileSync('.env', envContent);
    console.log('\n✅ .env file created successfully!');

    // Update contact information in components
    const contactFiles = [
      'src/components/Navbar.js',
      'src/components/Footer.js',
      'src/pages/Contact.js'
    ];

    for (const file of contactFiles) {
      if (fs.existsSync(file)) {
        let content = fs.readFileSync(file, 'utf8');
        content = content.replace(/\+91 98765 43210/g, contactPhone);
        content = content.replace(/info@comfortstay\.com/g, contactEmail);
        content = content.replace(/123 Comfort Street[\s\S]*?India/g, contactAddress);
        fs.writeFileSync(file, content);
      }
    }

    console.log('✅ Contact information updated in components!');

    console.log('\n🎉 Setup completed successfully!');
    console.log('\nNext steps:');
    console.log('1. Run: npm install');
    console.log('2. Run: npm start');
    console.log('3. Open http://localhost:3000 in your browser');
    console.log('\nFor deployment:');
    console.log('1. Run: firebase login');
    console.log('2. Run: firebase init hosting');
    console.log('3. Run: ./deploy.sh');

  } catch (error) {
    console.error('❌ Setup failed:', error.message);
  } finally {
    rl.close();
  }
}

setup();
