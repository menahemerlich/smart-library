import { nanoid } from 'nanoid'
import { dateOfString } from "./utils/dateOfString.js"


export class Book {
    constructor (title, category, copies, minCopies, expiresAt = null){
        this.id = nanoid(5)
        this.title = title
        this.category = category
        this.copies = copies
        this.minCopies = minCopies
        this.expiresAt = expiresAt
    }

    static validateBook(book){
        const result = {valid: true, errors: []}
        if (typeof book.title !== "string" || book.title.length < 1){
            result.valid = false
            result.errors.push("invalid title") 
        }
        if (typeof book.category !== "string" || book.category.length < 1){
            result.valid = false
            result.errors.push("invalid category") 
        }
        if (typeof book.copies !== "number" || book.copies < 0){
            result.valid = false
            result.errors.push("invalid copies") 
        }
        if (typeof book.minCopies !== "number" || book.minCopies < 0){
            result.valid = false
            result.errors.push("invalid minCopies") 
        }
        if (typeof book.expiresAt !== "string" || !(dateOfString(book.expiresAt))){
            result.valid = false
            result.errors.push("invalid expiresAt") 
        }
        return result
    }
}