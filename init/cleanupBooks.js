const mongoose = require('mongoose');
const Book = require('./models/Book');
const User = require('./models/User');

mongoose.connect('mongodb://127.0.0.1:27017/libraryDB')
.then(async () => {
  console.log('Connected');
  
  const books = await Book.find();
  for (const book of books) {
    if (book.borrowedBy) {
      const user = await User.findById(book.borrowedBy);
      if (!user) {
        book.borrowedBy = undefined; // make available
        await book.save();
        console.log(`Book ${book.title} is now available`);
      }
    }
  }
  console.log('Done');
  process.exit();
})
.catch(err => console.error(err));
