class Book {
  constructor(title, author) {
    this.title = title;
    this.author = author;
  }

  displayBook() {
    console.log(`Title: ${this.title}, Author: ${this.author}`);
  }
}
const book1 = new Book("Harry Potter", "J. K. Rowling");
book1.displayBook();