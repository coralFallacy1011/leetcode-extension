const fs = require('fs');
const path = require('path');

// Get API key from command line argument
const apiKey = process.argv[2];

if (!apiKey) {
  console.log('Usage: node create-env.js <your-api-key>');
  console.log('Example: node create-env.js gsk_xxxxxxxxxxxxx');
  process.exit(1);
}

const envContent = `# Groq API Key
GROQ_API_KEY=${apiKey.trim()}

# Server Port (optional, defaults to 3000)
PORT=3000
`;

const envPath = path.join(__dirname, '.env');

try {
  fs.writeFileSync(envPath, envContent);
  console.log('✅ .env file created successfully!');
  console.log(`📁 Location: ${envPath}`);
  console.log('\n🚀 You can now start the server with: npm start');
} catch (error) {
  console.error('❌ Error creating .env file:', error.message);
  process.exit(1);
}

