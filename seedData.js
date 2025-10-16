const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('./models/User');
const Book = require('./models/Book');
const Author = require('./models/Author');

// Connect to MongoDB
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/library-management', {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log("MongoDB connected for seeding");
    } catch (err) {
        console.log(`Error connecting to DB: ${err}`);
        process.exit(1);
    }
};

// Sample data
const sampleUsers = [
    {
        fullname: "Nguyễn Văn Hiệp",
        email: "hiep1@gmail.com",
        password: "123456",
        role: "user"
    },
    {
        fullname: "Admin User",
        email: "admin@library.com",
        password: "admin123",
        role: "admin"
    },
    {
        fullname: "Nguyễn Thị Mai",
        email: "mai@gmail.com",
        password: "123456",
        role: "user"
    }
];

const sampleAuthors = [
    {
        name: "Nguyễn Du",
        bio: "Nhà thơ lớn của Việt Nam, tác giả của Truyện Kiều",
        nationality: "Việt Nam",
        birthYear: 1765
    },
    {
        name: "Nam Cao",
        bio: "Nhà văn hiện thực phê phán nổi tiếng",
        nationality: "Việt Nam",
        birthYear: 1915
    },
    {
        name: "Tô Hoài",
        bio: "Nhà văn chuyên viết cho thiếu nhi",
        nationality: "Việt Nam",
        birthYear: 1920
    },
    {
        name: "William Shakespeare",
        bio: "Nhà thơ và nhà viết kịch người Anh",
        nationality: "Anh",
        birthYear: 1564
    },
    {
        name: "Leo Tolstoy",
        bio: "Nhà văn Nga nổi tiếng với các tác phẩm sử thi",
        nationality: "Nga",
        birthYear: 1828
    }
];

const sampleBooks = [
    {
        title: "Truyện Kiều",
        author: "Nguyễn Du",
        category: "Văn học cổ điển",
        description: "Tác phẩm kinh điển của văn học Việt Nam",
        isbn: "978-604-2-12345-6",
        publishedYear: 1820,
        available: true
    },
    {
        title: "Chí Phèo",
        author: "Nam Cao",
        category: "Văn học hiện thực",
        description: "Truyện ngắn nổi tiếng về số phận người nông dân",
        isbn: "978-604-2-12346-3",
        publishedYear: 1941,
        available: true
    },
    {
        title: "Dế Mèn phiêu lưu ký",
        author: "Tô Hoài",
        category: "Văn học thiếu nhi",
        description: "Truyện thiếu nhi kinh điển",
        isbn: "978-604-2-12347-0",
        publishedYear: 1941,
        available: true
    },
    {
        title: "Romeo và Juliet",
        author: "William Shakespeare",
        category: "Kịch",
        description: "Vở kịch tình yêu nổi tiếng",
        isbn: "978-604-2-12348-7",
        publishedYear: 1597,
        available: true
    },
    {
        title: "Chiến tranh và Hòa bình",
        author: "Leo Tolstoy",
        category: "Tiểu thuyết sử thi",
        description: "Tiểu thuyết sử thi vĩ đại",
        isbn: "978-604-2-12349-4",
        publishedYear: 1869,
        available: true
    },
    {
        title: "Những người khốn khổ",
        author: "Victor Hugo",
        category: "Tiểu thuyết xã hội",
        description: "Tiểu thuyết xã hội nổi tiếng",
        isbn: "978-604-2-12350-1",
        publishedYear: 1862,
        available: true
    },
    {
        title: "Tắt đèn",
        author: "Ngô Tất Tố",
        category: "Văn học hiện thực",
        description: "Tiểu thuyết về cuộc sống nông thôn",
        isbn: "978-604-2-12351-8",
        publishedYear: 1939,
        available: true
    },
    {
        title: "Số đỏ",
        author: "Vũ Trọng Phụng",
        category: "Văn học hiện thực",
        description: "Tiểu thuyết châm biếm xã hội",
        isbn: "978-604-2-12352-5",
        publishedYear: 1936,
        available: true
    }
];

// Seed function
const seedData = async () => {
    try {
        await connectDB();

        // Clear existing data
        await User.deleteMany({});
        await Book.deleteMany({});
        await Author.deleteMany({});
        console.log("Cleared existing data");

        // Create users
        console.log("Creating users...");
        for (const userData of sampleUsers) {
            const hashedPassword = await bcrypt.hash(userData.password, 10);
            const user = new User({
                ...userData,
                password: hashedPassword
            });
            await user.save();
            console.log(`Created user: ${userData.email}`);
        }

        // Create authors
        console.log("Creating authors...");
        for (const authorData of sampleAuthors) {
            const author = new Author(authorData);
            await author.save();
            console.log(`Created author: ${authorData.name}`);
        }

        // Create books
        console.log("Creating books...");
        for (const bookData of sampleBooks) {
            const book = new Book(bookData);
            await book.save();
            console.log(`Created book: ${bookData.title}`);
        }

        console.log("✅ Data seeding completed successfully!");
        console.log(`Created ${sampleUsers.length} users, ${sampleAuthors.length} authors, ${sampleBooks.length} books`);

    } catch (error) {
        console.error("Error seeding data:", error);
    } finally {
        mongoose.connection.close();
        console.log("Database connection closed");
    }
};

// Run the seed function
seedData();
