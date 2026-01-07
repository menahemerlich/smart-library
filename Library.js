import { Book } from "./Book.js";

export class Librery{
    constructor(){
        this.librery = []
    }

    addBook(book){
        if (!Book.validateBook(book).valid){
            return Book.validateBook(book)
        }
        this.librery.push(book)
        return Book.validateBook(book).valid
    }

    removeBook(bookId){
        const before = this.librery.length
        this.librery = this.librery.filter((book) => {
            if (book.id !== bookId){
                return true
            }
        })
        const after = this.librery.length
        if (before === after){
            return `book [${bookId}] is not exist.`
        }
        return `book [${bookId}] is removed.`
    }
}

// const librery = new Librery
// const book = new Book( "I'm here",  "History",  5,  7,  "01-02-2020")
// console.log(librery.addBook(book))
// console.log(librery.librery);
// console.log(librery.removeBook(librery.librery[0].id))
// console.log(librery.librery);


