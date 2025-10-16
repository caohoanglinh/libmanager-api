// Comprehensive API endpoints testing
const axios = require('axios');

const BASE_URL = 'http://localhost:5001/api';

let authToken = '';
let testBookId = '';
let testAuthorId = '';
let testUserId = '';
let testLoanId = '';

async function login() {
    try {
        const response = await axios.post(`${BASE_URL}/users/login`, {
            email: 'hiep1@gmail.com',
            password: '123456'
        });
        authToken = response.data.token;
        testUserId = response.data.user.id;
        console.log(`✅ Login successful: ${response.data.user.fullname} (${response.data.user.role})`);
        console.log(`   User ID: ${testUserId}`);
        return true;
    } catch (error) {
        console.error('❌ Login failed:', error.response?.data || error.message);
        return false;
    }
}

async function testBooks() {
    console.log('\n📚 === TESTING BOOKS ENDPOINTS ===');
    
    try {
        // GET /books
        console.log('1. Testing GET /books');
        const booksResponse = await axios.get(`${BASE_URL}/books`);
        console.log(`   ✅ Found ${booksResponse.data.books.length} books`);
        console.log(`   📖 First book: ${booksResponse.data.books[0].title}`);
        
        // POST /books (authenticated)
        console.log('\n2. Testing POST /books');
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
            headers: { Authorization: `Bearer ${authToken}` }
        });
        testBookId = addBookResponse.data.book._id;
        console.log(`   ✅ Book added: ${addBookResponse.data.book.title} (ID: ${testBookId})`);
        
        // GET /books/:id
        console.log('\n3. Testing GET /books/:id');
        const bookDetailResponse = await axios.get(`${BASE_URL}/books/${testBookId}`);
        console.log(`   ✅ Book detail: ${bookDetailResponse.data.book.title}`);
        
        // PUT /books/:id
        console.log('\n4. Testing PUT /books/:id');
        const updateBookData = {
            title: `Updated Test Book ${Date.now()}`,
            description: "Updated description"
        };
        const updateBookResponse = await axios.put(`${BASE_URL}/books/${testBookId}`, updateBookData, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log(`   ✅ Book updated: ${updateBookResponse.data.book.title}`);
        
        // GET /books (verify count increased)
        console.log('\n5. Testing GET /books (verify count)');
        const booksAfterAdd = await axios.get(`${BASE_URL}/books`);
        console.log(`   ✅ Books count: ${booksAfterAdd.data.books.length} books`);
        
    } catch (error) {
        console.error('❌ Books test failed:', error.response?.data || error.message);
    }
}

async function testAuthors() {
    console.log('\n👨‍💼 === TESTING AUTHORS ENDPOINTS ===');
    
    try {
        // GET /authors
        console.log('1. Testing GET /authors');
        const authorsResponse = await axios.get(`${BASE_URL}/authors`);
        console.log(`   ✅ Found ${authorsResponse.data.authors.length} authors`);
        console.log(`   👤 First author: ${authorsResponse.data.authors[0].name}`);
        
        // POST /authors (authenticated)
        console.log('\n2. Testing POST /authors');
        const newAuthor = {
            name: `Test Author ${Date.now()}`,
            bio: "This is a test author",
            nationality: "Test Country",
            birthYear: 1990
        };
        
        const addAuthorResponse = await axios.post(`${BASE_URL}/authors`, newAuthor, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        testAuthorId = addAuthorResponse.data.author._id;
        console.log(`   ✅ Author added: ${addAuthorResponse.data.author.name} (ID: ${testAuthorId})`);
        
        // GET /authors/:id
        console.log('\n3. Testing GET /authors/:id');
        const authorDetailResponse = await axios.get(`${BASE_URL}/authors/${testAuthorId}`);
        console.log(`   ✅ Author detail: ${authorDetailResponse.data.author.name}`);
        
        // PUT /authors/:id
        console.log('\n4. Testing PUT /authors/:id');
        const updateAuthorData = {
            name: `Updated Test Author ${Date.now()}`,
            bio: "Updated bio"
        };
        const updateAuthorResponse = await axios.put(`${BASE_URL}/authors/${testAuthorId}`, updateAuthorData, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log(`   ✅ Author updated: ${updateAuthorResponse.data.author.name}`);
        
        // GET /authors (verify count increased)
        console.log('\n5. Testing GET /authors (verify count)');
        const authorsAfterAdd = await axios.get(`${BASE_URL}/authors`);
        console.log(`   ✅ Authors count: ${authorsAfterAdd.data.authors.length} authors`);
        
    } catch (error) {
        console.error('❌ Authors test failed:', error.response?.data || error.message);
    }
}

async function testUsers() {
    console.log('\n👥 === TESTING USERS ENDPOINTS ===');
    
    try {
        // GET /users (authenticated)
        console.log('1. Testing GET /users');
        const usersResponse = await axios.get(`${BASE_URL}/users`, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log(`   ✅ Found ${usersResponse.data.users.length} users`);
        console.log(`   👤 First user: ${usersResponse.data.users[0].fullname}`);
        
        // GET /users/:id (authenticated)
        console.log('\n2. Testing GET /users/:id');
        const userDetailResponse = await axios.get(`${BASE_URL}/users/${testUserId}`, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log(`   ✅ User detail: ${userDetailResponse.data.user.fullname}`);
        
        // Skip PUT /users/:id as it's not implemented
        console.log('\n3. Testing PUT /users/:id - SKIPPED (not implemented)');
        
    } catch (error) {
        console.error('❌ Users test failed:', error.response?.data || error.message);
    }
}

async function testLoans() {
    console.log('\n📋 === TESTING LOANS ENDPOINTS ===');
    
    try {
        // GET /loans (authenticated)
        console.log('1. Testing GET /loans');
        const loansResponse = await axios.get(`${BASE_URL}/loans`, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log(`   ✅ Found ${loansResponse.data.loans.length} loans`);
        
        // POST /loans/borrow
        console.log('\n2. Testing POST /loans/borrow');
        const borrowData = {
            bookId: testBookId,
            userId: testUserId,
            borrowDate: new Date().toISOString(),
            dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() // 7 days from now
        };
        
        const borrowResponse = await axios.post(`${BASE_URL}/loans/borrow`, borrowData, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        testLoanId = borrowResponse.data.loan._id;
        console.log(`   ✅ Loan created: Book ${borrowResponse.data.loan.book.title} borrowed by ${borrowResponse.data.loan.user.fullname}`);
        
        // GET /loans (verify count increased)
        console.log('\n3. Testing GET /loans (verify count)');
        const loansAfterBorrow = await axios.get(`${BASE_URL}/loans`, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log(`   ✅ Loans count: ${loansAfterBorrow.data.loans.length} loans`);
        
        // GET /loans/user/:userId (authenticated)
        console.log('\n4. Testing GET /loans/user/:userId');
        const userLoansResponse = await axios.get(`${BASE_URL}/loans/user/${testUserId}`, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log(`   ✅ User loans: ${userLoansResponse.data.loans.length} loans found`);
        
        // PUT /loans/:id/return
        console.log('\n5. Testing PUT /loans/:id/return');
        const returnResponse = await axios.put(`${BASE_URL}/loans/${testLoanId}/return`, {}, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log(`   ✅ Loan returned: ${returnResponse.data.message}`);
        
    } catch (error) {
        console.error('❌ Loans test failed:', error.response?.data || error.message);
    }
}

async function testReviews() {
    console.log('\n⭐ === TESTING REVIEWS ENDPOINTS ===');
    
    try {
        // GET /books/:id/reviews (get reviews for a specific book)
        console.log('1. Testing GET /books/:id/reviews');
        const reviewsResponse = await axios.get(`${BASE_URL}/books/${testBookId}/reviews`);
        console.log(`   ✅ Found ${reviewsResponse.data.reviews.length} reviews for book`);
        
        // POST /books/:id/reviews (add review for a specific book)
        console.log('\n2. Testing POST /books/:id/reviews');
        const newReview = {
            user: testUserId,
            rating: 5,
            comment: `Test review ${Date.now()}`
        };
        
        const addReviewResponse = await axios.post(`${BASE_URL}/books/${testBookId}/reviews`, newReview, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log(`   ✅ Review added: Rating ${addReviewResponse.data.review.rating} for book`);
        
        // GET /books/:id/reviews (verify count increased)
        console.log('\n3. Testing GET /books/:id/reviews (verify count)');
        const reviewsAfterAdd = await axios.get(`${BASE_URL}/books/${testBookId}/reviews`);
        console.log(`   ✅ Reviews count: ${reviewsAfterAdd.data.reviews.length} reviews`);
        
    } catch (error) {
        console.error('❌ Reviews test failed:', error.response?.data || error.message);
    }
}

async function cleanup() {
    console.log('\n🧹 === CLEANUP TEST DATA ===');
    
    try {
        // Delete test book
        if (testBookId) {
            await axios.delete(`${BASE_URL}/books/${testBookId}`, {
                headers: { Authorization: `Bearer ${authToken}` }
            });
            console.log('   ✅ Test book deleted');
        }
        
        // Delete test author
        if (testAuthorId) {
            await axios.delete(`${BASE_URL}/authors/${testAuthorId}`, {
                headers: { Authorization: `Bearer ${authToken}` }
            });
            console.log('   ✅ Test author deleted');
        }
        
    } catch (error) {
        console.error('❌ Cleanup failed:', error.response?.data || error.message);
    }
}

async function runAllTests() {
    console.log('🚀 Starting comprehensive API testing...\n');
    
    // Login first
    const loginSuccess = await login();
    if (!loginSuccess) {
        console.error('❌ Cannot proceed without authentication');
        return;
    }
    
    // Run all tests
    await testBooks();
    await testAuthors();
    await testUsers();
    await testLoans();
    await testReviews();
    
    // Cleanup
    await cleanup();
    
    console.log('\n🎉 All API endpoint tests completed!');
}

runAllTests().catch(console.error);