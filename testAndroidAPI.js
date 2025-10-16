// Test API endpoints that Android app will call
const axios = require('axios');

const BASE_URL = 'http://localhost:5001/api';

async function testAndroidAPI() {
    try {
        console.log('🧪 Testing API endpoints for Android app...\n');

        // Test 1: Get books (no auth required)
        console.log('1. Testing GET /books (no auth)');
        const booksResponse = await axios.get(`${BASE_URL}/books`);
        console.log(`✅ Books: ${booksResponse.data.books.length} books found`);
        console.log(`   First book: ${booksResponse.data.books[0].title}`);
        console.log(`   Response structure:`, Object.keys(booksResponse.data));
        console.log('');

        // Test 2: Get authors (no auth required)
        console.log('2. Testing GET /authors (no auth)');
        const authorsResponse = await axios.get(`${BASE_URL}/authors`);
        console.log(`✅ Authors: ${authorsResponse.data.authors.length} authors found`);
        console.log(`   First author: ${authorsResponse.data.authors[0].name}`);
        console.log(`   Response structure:`, Object.keys(authorsResponse.data));
        console.log('');

        // Test 3: Test with different base URLs
        console.log('3. Testing different base URLs...');
        
        // Test localhost
        try {
            const localhostResponse = await axios.get('http://localhost:5001/api/books');
            console.log('✅ localhost:5001 works');
        } catch (e) {
            console.log('❌ localhost:5001 failed:', e.message);
        }

        // Test 10.0.2.2 (emulator)
        try {
            const emulatorResponse = await axios.get('http://10.0.2.2:5001/api/books');
            console.log('✅ 10.0.2.2:5001 works');
        } catch (e) {
            console.log('❌ 10.0.2.2:5001 failed:', e.message);
        }

        console.log('\n🎉 API tests completed!');

    } catch (error) {
        console.error('❌ Test failed:', error.response?.data || error.message);
    }
}

testAndroidAPI();
