let myLibrary = [];

function Book(title, author, num_of_pages, readBook, id){
    if (!new.target){
        throw Error("You must use the new keyword");
    }
    this.title = title;
    this.author = author;
    this.num_of_pages = num_of_pages;
    this.readBook = readBook;
    this.id = id;
}
function addBookToLibrary(title, author, num_of_pages, readBook) {
    const book = new Book(title, author, num_of_pages, readBook, crypto.randomUUID());
    myLibrary.push(book);
    renderLibrary();
}


addBookToLibrary("The Great Gatsby", "F Scott Fitzgerald", 180, true);
addBookToLibrary("To Kill a Mockingbird", "Harper Lee", 281, false);
addBookToLibrary("1984", "George Orwell", 328, true);
addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, false);
addBookToLibrary("The Lord of the Rings", "J.R.R. Tolkien", 1178, true);
addBookToLibrary("The Catcher in the Rye", "J.D. Salinger", 234, false);
addBookToLibrary("The Alchemist", "Paulo Coelho", 208, true);

console.log(myLibrary.length)

function renderLibrary() {
  const tbody = document.getElementById("library-body"); /*get the table body*/

  tbody.innerHTML = ""; /*clear the table*/

  myLibrary.forEach(book => {
    const row = document.createElement("tr");

    const titleCell = document.createElement("td");
    titleCell.textContent = book.title;

    const authorCell = document.createElement("td");
    authorCell.textContent = book.author;

    const pagesCell = document.createElement("td");
    pagesCell.textContent = book.num_of_pages;

    const readCell = document.createElement("td");
    readCell.textContent = book.readBook ? "Yes" : "No";
    readCell.classList.add(book.readBook ? "read" : "not-read");

    const bookIDCell = document.createElement("td");
    bookIDCell.textContent = book.id;

    const deleteCell = document.createElement("td");
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
      myLibrary = myLibrary.filter(b => b.id !== book.id);
      renderLibrary();
    });
    deleteCell.appendChild(deleteButton);

    const bookreadCell = document.createElement("td");
    const bookreadButton = document.createElement("button");
    bookreadButton.textContent = book.readBook ? "Mark as not read" : "Mark as read";
    bookreadButton.addEventListener("click", () => {
        book.readBook = !book.readBook;
        renderLibrary();
    });
    bookreadCell.appendChild(bookreadButton);

    row.append(titleCell, authorCell, pagesCell, readCell, bookIDCell, deleteCell, bookreadCell);
    tbody.appendChild(row);
  });
}

addBook.addEventListener("click", () => {
    if (bookForm.style.display === "none"){
        bookForm.style.display = "block";
    } else {
        bookForm.style.display = "none";
    }
})


/*Form submission*/
const form = document.getElementById("bookForm");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const data = new FormData(form);

    const book = {
        title: data.get("title"),
        author: data.get("author"),
        num_of_pages: Number(data.get("num_of_pages")),
        readBook: data.get("readBook"),
        id: crypto.randomUUID(),
    };
    myLibrary.push(book);
    renderLibrary();
    form.reset();
})

