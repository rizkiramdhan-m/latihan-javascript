class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }

    info() {
        return `${this.title} oleh ${this.author}`;
    }
}

class Ebook extends Book {
    #fileSize; 

    constructor(title, author, fileSize) {
        super(title, author);
        this.#fileSize = fileSize;
    }

    info() {
        return `${this.title} oleh ${this.author}, ukuran file: ${this.#fileSize} MB`;
    }

    getFileSize() {
        return this.#fileSize;
    }
}

const ebook = new Ebook("Belajar JavaScript", "John Doe", 5);
console.log(ebook.info()); 

console.log("Ukuran file:", ebook.getFileSize(), "MB"); 
