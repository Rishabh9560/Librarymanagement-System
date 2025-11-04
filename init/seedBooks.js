const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Book = require("../models/Book");  // because seedBooks.js is in init folder

dotenv.config(); // must be before using process.env.MONGO_URI

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ MongoDB Connection Error:", err));

const books = [
  {
    "title": "The Midnight Library",
    "author": "Matt Haig",
    "category": "Fantasy Fiction",
    "description": "Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780593187780-L.jpg",
    "quantity": 5,
    "available": true
  },
  {
    "title": "To Kill a Mockingbird",
    "author": "Harper Lee",
    "category": "Classic Literature",
    "description": "A novel about the serious issues of rape and racial inequality, but it is also a story about the innocence of childhood and the journey to understanding.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780061120084-L.jpg",
    "quantity": 3,
    "available": true
  },
  {
    "title": "1984",
    "author": "George Orwell",
    "category": "Dystopian Fiction",
    "description": "A dystopian social science fiction novel and cautionary tale about the dangers of totalitarianism, mass surveillance, and repressive regimentation.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg",
    "quantity": 7,
    "available": true
  },
  {
    "title": "Sapiens: A Brief History of Humankind",
    "author": "Yuval Noah Harari",
    "category": "Non-Fiction",
    "description": "Explores the history of humankind, from the Stone Age to the present day.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg",
    "quantity": 2,
    "available": true
  },
  {
    "title": "Dune",
    "author": "Frank Herbert",
    "category": "Science Fiction",
    "description": "Set in the distant future amidst a feudal interstellar society, this novel tells the story of young Paul Atreides.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780441013593-L.jpg",
    "quantity": 1,
    "available": true
  },
  {
    "title": "The Lord of the Rings",
    "author": "J.R.R. Tolkien",
    "category": "High Fantasy",
    "description": "An epic high-fantasy novel. The story began as a sequel to Tolkien's 1937 children's book The Hobbit.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780618640157-L.jpg",
    "quantity": 4,
    "available": true
  },
  {
    "title": "Pride and Prejudice",
    "author": "Jane Austen",
    "category": "Romance",
    "description": "A romantic novel of manners written by Jane Austen in 1813.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg",
    "quantity": 6,
    "available": true
  },
  {
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "category": "Classic Literature",
    "description": "A novel about the American dream, decadence, idealism, and excess in the Roaring Twenties.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg",
    "quantity": 2,
    "available": true
  },
  {
    "title": "The Hobbit",
    "author": "J.R.R. Tolkien",
    "category": "Fantasy",
    "description": "A children's fantasy novel. It was published on 21 September 1937 to wide critical acclaim.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780345339683-L.jpg",
    "quantity": 8,
    "available": true
  },
  {
    "title": "The Alchemist",
    "author": "Paulo Coelho",
    "category": "Fantasy",
    "description": "An allegorical novel which follows a young Andalusian shepherd in his journey to the pyramids of Egypt.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780061122415-L.jpg",
    "quantity": 10,
    "available": true
  },
  {
    "title": "A Game of Thrones",
    "author": "George R.R. Martin",
    "category": "High Fantasy",
    "description": "The first novel in A Song of Ice and Fire, a series of fantasy novels.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780553593716-L.jpg",
    "quantity": 3,
    "available": true
  },
  {
    "title": "Atomic Habits",
    "author": "James Clear",
    "category": "Self-Help",
    "description": "An easy & proven way to build good habits & break bad ones.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
    "quantity": 12,
    "available": true
  },
  {
    "title": "The Catcher in the Rye",
    "author": "J.D. Salinger",
    "category": "Classic Literature",
    "description": "A story about adolescent alienation and loss of innocence.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780316769488-L.jpg",
    "quantity": 3,
    "available": true
  },
  {
    "title": "Brave New World",
    "author": "Aldous Huxley",
    "category": "Dystopian Fiction",
    "description": "A dystopian novel which anticipates developments in reproductive technology, sleep-learning, and psychological manipulation.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780060850524-L.jpg",
    "quantity": 5,
    "available": true
  },
  {
    "title": "The Hitchhiker's Guide to the Galaxy",
    "author": "Douglas Adams",
    "category": "Science Fiction",
    "description": "A comedy science fiction series created by Douglas Adams.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780345391803-L.jpg",
    "quantity": 7,
    "available": true
  },
  {
    "title": "Fahrenheit 451",
    "author": "Ray Bradbury",
    "category": "Dystopian Fiction",
    "description": "A dystopian novel presenting a future American society where books are outlawed and firemen burn any that are found.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9781451673319-L.jpg",
    "quantity": 4,
    "available": true
  },
  {
    "title": "The Subtle Art of Not Giving a F*ck",
    "author": "Mark Manson",
    "category": "Self-Help",
    "description": "A counterintuitive approach to living a good life.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780062457714-L.jpg",
    "quantity": 9,
    "available": true
  },
  {
    "title": "Moby Dick",
    "author": "Herman Melville",
    "category": "Adventure Fiction",
    "description": "The saga of Captain Ahab and his obsession with a giant white whale, Moby Dick.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9781503280786-L.jpg",
    "quantity": 2,
    "available": true
  },
  {
    "title": "Educated: A Memoir",
    "author": "Tara Westover",
    "category": "Memoir",
    "description": "A memoir about a young girl who, kept out of school, leaves her survivalist family and goes on to earn a PhD from Cambridge University.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780399590504-L.jpg",
    "quantity": 4,
    "available": true
  },
  {
    "title": "Where the Crawdads Sing",
    "author": "Delia Owens",
    "category": "Mystery",
    "description": "A story of a young woman's resilience and her connection to the marsh she calls home, intertwined with a murder mystery.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780735219090-L.jpg",
    "quantity": 6,
    "available": true
  },
  {
    "title": "The Martian",
    "author": "Andy Weir",
    "category": "Science Fiction",
    "description": "An astronaut becomes stranded on Mars after his team assume him dead, and must rely on his ingenuity to find a way to signal to Earth that he is alive.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780553418026-L.jpg",
    "quantity": 1,
    "available": true
  },
  {
    "title": "Becoming",
    "author": "Michelle Obama",
    "category": "Memoir",
    "description": "The memoir of former United States first lady Michelle Obama.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9781524763138-L.jpg",
    "quantity": 5,
    "available": true
  },
  {
    "title": "The Road",
    "author": "Cormac McCarthy",
    "category": "Post-Apocalyptic",
    "description": "A father and his son walk alone through burned America. Nothing moves in the ravaged landscape save the ash on the wind.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780307387899-L.jpg",
    "quantity": 2,
    "available": true
  },
  {
    "title": "Project Hail Mary",
    "author": "Andy Weir",
    "category": "Science Fiction",
    "description": "Ryland Grace is the sole survivor on a desperate, last-chance mission—and if he fails, humanity and the earth itself will perish.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780593135200-L.jpg",
    "quantity": 3,
    "available": true
  },
  {
    "title": "Circe",
    "author": "Madeline Miller",
    "category": "Fantasy Fiction",
    "description": "In the house of Helios, god of the sun and mightiest of the Titans, a daughter is born. But Circe is a strange child—not powerful, like her father, nor viciously alluring like her mother.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780316556347-L.jpg",
    "quantity": 2,
    "available": true
  },
  {
    "title": "Frankenstein",
    "author": "Mary Shelley",
    "category": "Gothic Fiction",
    "description": "The story of Victor Frankenstein, a young scientist who creates a sapient creature in an unorthodox scientific experiment.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780486282114-L.jpg",
    "quantity": 4,
    "available": true
  },
  {
    "title": "The Vanishing Half",
    "author": "Brit Bennett",
    "category": "Historical Fiction",
    "description": "The Vignes twin sisters will always be identical. But after growing up together in a small, southern black community and running away at age sixteen, it's not just the shape of their daily lives that is different as adults, it's everything.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780525536291-L.jpg",
    "quantity": 5,
    "available": true
  },
  {
    "title": "The Song of Achilles",
    "author": "Madeline Miller",
    "category": "Historical Fiction",
    "description": "A tale of gods, kings, immortal fame, and the human heart, The Song of Achilles is a dazzling literary feat that brilliantly reimagines Homer’s enduring masterwork, The Iliad.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780062060624-L.jpg",
    "quantity": 3,
    "available": true
  },
  {
    "title": "Thinking, Fast and Slow",
    "author": "Daniel Kahneman",
    "category": "Non-Fiction",
    "description": "Kahneman takes us on a groundbreaking tour of the mind and explains the two systems that drive the way we think.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9780374533557-L.jpg",
    "quantity": 1,
    "available": true
  },
  {
    "title": "The Seven Husbands of Evelyn Hugo",
    "author": "Taylor Jenkins Reid",
    "category": "Historical Fiction",
    "description": "Aging and reclusive Hollywood movie icon Evelyn Hugo is finally ready to tell the truth about her glamorous and scandalous life. But when she chooses unknown magazine reporter Monique Grant for the job, no one is more astounded than Monique herself.",
    "coverImage": "https://covers.openlibrary.org/b/isbn/9781501161933-L.jpg",
    "quantity": 8,
    "available": true
  }
]





async function seedDB() {
  try {
    await Book.deleteMany({});
    await Book.insertMany(books);
    console.log("Books seeded successfully");
    mongoose.connection.close();
  } catch (err) {
    console.log("Error seeding books:", err);
  }
}

seedDB();
