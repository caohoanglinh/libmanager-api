// Test API endpoints
const axios = require('axios');

const BASE_URL = 'http://localhost:5001/api';

async function testAPI() {
    try {
        console.log('🧪 Testing API endpoints...\n');

        // Test 1: Get books
        console.log('1. Testing GET /books');
        const booksResponse = await axios.get(`${BASE_URL}/books`);
        console.log(`✅ Books: ${booksResponse.data.books.length} books found`);
        console.log(`   First book: ${booksResponse.data.books[0].title}\n`);

        // Test 2: Get authors
        console.log('2. Testing GET /authors');
        const authorsResponse = await axios.get(`${BASE_URL}/authors`);
        console.log(`✅ Authors: ${authorsResponse.data.authors.length} authors found`);
        console.log(`   First author: ${authorsResponse.data.authors[0].name}\n`);

        // Test 3: Login
        console.log('3. Testing POST /users/login');
        const loginResponse = await axios.post(`${BASE_URL}/users/login`, {
            email: 'hiep1@gmail.com',
            password: '123456'
        });
        console.log(`✅ Login successful for: ${loginResponse.data.user.fullname}`);
        console.log(`   Role: ${loginResponse.data.user.role}`);
        console.log(`   Token: ${loginResponse.data.token.substring(0, 20)}...\n`);

        const token = loginResponse.data.token;

        // Test 4: Add new book (authenticated)
        console.log('4. Testing POST /books (authenticated)');
        const newBook = {
            title: `Test Book ${Date.now()}`,
            author: "Test Author",
            category: "Test Category",
            description: "This is a test book",
            isbn: "TEST-123",
            publishedYear: 2024,
            available: true
        };
        
        const addBookResponse = await axios.post(`${BASE_URL}/books`, newBook, {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.log(`✅ Book added: ${addBookResponse.data.book?.title || 'Success'}\n`);

        // Test 5: Add new author (authenticated)
        console.log('5. Testing POST /authors (authenticated)');
        const newAuthor = {
            name: `Test Author ${Date.now()}`,
            bio: "This is a test author",
            nationality: "Test Country",
            birthYear: 1990
        };
        
        const addAuthorResponse = await axios.post(`${BASE_URL}/authors`, newAuthor, {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.log(`✅ Author added: ${addAuthorResponse.data.author?.name || 'Success'}\n`);

        console.log('🎉 All tests passed! API is working correctly.');

    } catch (error) {
        console.error('❌ Test failed:', error.response?.data || error.message);
    }
}

testAPI();
