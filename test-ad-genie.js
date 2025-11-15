/**
 * Simple test script for Ad Genie
 * Run with: node test-ad-genie.js
 * 
 * Note: This requires a .env.local file with GEMINI_API_KEY set
 */

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function testAdGeneration() {
  console.log('🧪 Ad Genie Test Script\n');
  console.log('This script tests the ad generation API endpoint.\n');
  console.log('Make sure your Next.js dev server is running on http://localhost:3000\n');

  rl.question('Enter a product/offer description to test: ', async (prompt) => {
    if (!prompt.trim()) {
      console.log('❌ Prompt cannot be empty');
      rl.close();
      return;
    }

    try {
      console.log('\n📤 Sending request to /api/generate-ad...\n');
      
      const response = await fetch('http://localhost:3000/api/generate-ad', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();

      if (!response.ok) {
        console.log('❌ Error:', data.error);
        rl.close();
        return;
      }

      console.log('✅ Success! Generated Ad:\n');
      console.log('─'.repeat(50));
      console.log(data.text);
      console.log('─'.repeat(50));
      console.log('\n✨ Test completed successfully!');
    } catch (error) {
      console.error('❌ Test failed:', error.message);
      console.log('\nMake sure:');
      console.log('1. Your Next.js dev server is running (npm run dev)');
      console.log('2. GEMINI_API_KEY is set in your .env.local file');
      console.log('3. You have an internet connection');
    } finally {
      rl.close();
    }
  });
}

// Check if fetch is available (Node.js 18+)
if (typeof fetch === 'undefined') {
  console.log('❌ This script requires Node.js 18+ or you need to install node-fetch');
  console.log('   Install: npm install node-fetch');
  process.exit(1);
}

testAdGeneration();

