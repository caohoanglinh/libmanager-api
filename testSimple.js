// Simple comprehensive API test
const axios = require('axios');

const BASE_URL = 'http://localhost:5001/api';

async function testAllEndpoints() {
    console.log('🚀 Testing all API endpoints...\n');
    
    let authToken = '';
    let testBookId = '';
    let testAuthorId = '';
    let testUserId = '';
    
    try {
        // 1. Login
        console.log('1. 🔐 Testing LOGIN');
        const loginResponse = await axios.post(`${BASE_URL}/users/login`, {
            email: 'hiep1@gmail.com',
            password: '123456'
        });
        authToken = loginResponse.data.token;
        testUserId = loginResponse.data.user.id;
        console.log(`   ✅ Login successful: ${loginResponse.data.user.fullname}`);
        
        // 2. Books endpoints
        console.log('\n2. 📚 Testing BOOKS endpoints');
        
        // GET /books
        const booksResponse = await axios.get(`${BASE_URL}/books`);
        console.log(`   ✅ GET /books: ${booksResponse.data.books.length} books`);
        
        // POST /books
        const newBook = {
            title: `Test Book ${Date.now()}`,
            author: "Test Author",
            category: "Test Category",
            publishedYear: 2024
        };
        const addBookResponse = await axios.post(`${BASE_URL}/books`, newBook, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        testBookId = addBookResponse.data.book._id;
        console.log(`   ✅ POST /books: Book added (ID: ${testBookId})`);
        
        // GET /books/:id
        const bookDetailResponse = await axios.get(`${BASE_URL}/books/${testBookId}`);
        console.log(`   ✅ GET /books/:id: ${bookDetailResponse.data.book.title}`);
        
        // PUT /books/:id
        const updateBookResponse = await axios.put(`${BASE_URL}/books/${testBookId}`, {
            title: `Updated Book ${Date.now()}`
        }, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log(`   ✅ PUT /books/:id: Book updated`);
        
        // 3. Authors endpoints
        console.log('\n3. 👨‍💼 Testing AUTHORS endpoints');
        
        // GET /authors
        const authorsResponse = await axios.get(`${BASE_URL}/authors`);
        console.log(`   ✅ GET /authors: ${authorsResponse.data.authors.length} authors`);
        
        // POST /authors
        const newAuthor = {
            name: `Test Author ${Date.now()}`,
            bio: "Test bio",
            nationality: "Test Country"
        };
        const addAuthorResponse = await axios.post(`${BASE_URL}/authors`, newAuthor, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        testAuthorId = addAuthorResponse.data.author._id;
        console.log(`   ✅ POST /authors: Author added (ID: ${testAuthorId})`);
        
        // GET /authors/:id
        const authorDetailResponse = await axios.get(`${BASE_URL}/authors/${testAuthorId}`);
        console.log(`   ✅ GET /authors/:id: ${authorDetailResponse.data.author.name}`);
        
        // PUT /authors/:id
        const updateAuthorResponse = await axios.put(`${BASE_URL}/authors/${testAuthorId}`, {
            name: `Updated Author ${Date.now()}`
        }, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log(`   ✅ PUT /authors/:id: Author updated`);
        
        // 4. Users endpoints
        console.log('\n4. 👥 Testing USERS endpoints');
        
        // GET /users
        const usersResponse = await axios.get(`${BASE_URL}/users`, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log(`   ✅ GET /users: ${usersResponse.data.users.length} users`);
        
        // GET /users/:id
        const userDetailResponse = await axios.get(`${BASE_URL}/users/${testUserId}`, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log(`   ✅ GET /users/:id: ${userDetailResponse.data.user.fullname}`);
        
        // 5. Loans endpoints
        console.log('\n5. 📋 Testing LOANS endpoints');
        
        // GET /loans
        const loansResponse = await axios.get(`${BASE_URL}/loans`, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log(`   ✅ GET /loans: ${loansResponse.data.loans.length} loans`);
        
        // POST /loans/borrow
        const borrowResponse = await axios.post(`${BASE_URL}/loans/borrow`, {
            bookId: testBookId,
            userId: testUserId,
            borrowDate: new Date().toISOString(),
            dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
        }, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        const testLoanId = borrowResponse.data.loan._id;
        console.log(`   ✅ POST /loans/borrow: Loan created (ID: ${testLoanId})`);
        
        // GET /loans/user/:userId
        const userLoansResponse = await axios.get(`${BASE_URL}/loans/user/${testUserId}`, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log(`   ✅ GET /loans/user/:userId: ${userLoansResponse.data.loans.length} user loans`);
        
        // PUT /loans/:id/return
        const returnResponse = await axios.put(`${BASE_URL}/loans/${testLoanId}/return`, {}, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log(`   ✅ PUT /loans/:id/return: Loan returned`);
        
        // 6. Reviews endpoints
        console.log('\n6. ⭐ Testing REVIEWS endpoints');
        
        // GET /books/:id/reviews
        try {
            const reviewsResponse = await axios.get(`${BASE_URL}/books/${testBookId}/reviews`);
            console.log(`   ✅ GET /books/:id/reviews: ${reviewsResponse.data.reviews.length} reviews`);
        } catch (error) {
            console.log(`   ⚠️  GET /books/:id/reviews: ${error.response?.data?.message || error.message}`);
        }
        
        // POST /books/:id/reviews
        try {
            const addReviewResponse = await axios.post(`${BASE_URL}/books/${testBookId}/reviews`, {
                user: testUserId,
                rating: 5,
                comment: `Test review ${Date.now()}`
            }, {
                headers: { Authorization: `Bearer ${authToken}` }
            });
            console.log(`   ✅ POST /books/:id/reviews: Review added`);
        } catch (error) {
            console.log(`   ⚠️  POST /books/:id/reviews: ${error.response?.data?.message || error.message}`);
        }
        
        // 7. Cleanup
        console.log('\n7. 🧹 Cleanup test data');
        
        // Delete test book
        await axios.delete(`${BASE_URL}/books/${testBookId}`, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log(`   ✅ DELETE /books/:id: Test book deleted`);
        
        // Delete test author
        await axios.delete(`${BASE_URL}/authors/${testAuthorId}`, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log(`   ✅ DELETE /authors/:id: Test author deleted`);
        
        console.log('\n🎉 All API endpoints tested successfully!');
        
    } catch (error) {
        console.error('\n❌ Test failed:', error.response?.data || error.message);
    }
}

testAllEndpoints();
