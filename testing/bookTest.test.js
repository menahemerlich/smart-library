import test from "node:test"
import assert from "node:assert/strict";
import { Book } from "../Book.js";
import { Librery } from "../Library.js";

const librery = new Librery
await test("legal book test", ()=>{assert.deepEqual(librery.addBook(new Book( "I'm here",  "History",  5,  7,  "01-02-2020")), true)})
test("legal title test", ()=>{assert.deepEqual(librery.addBook(new Book( "",  "History",  5,  7,  "01-02-2020")), { valid: false, errors: [ 'invalid title' ] })})
test("legal category test", ()=>{assert.deepEqual(librery.addBook(new Book( "I'm here",  "",  5,  7,  "01-02-2020")), { valid: false, errors: [ 'invalid category' ] })})
test("legal copies test", ()=>{assert.deepEqual(librery.addBook(new Book( "I'm here",  "History",  -5,  7,  "01-02-2020")), { valid: false, errors: [ 'invalid copies' ] })})
test("legal minCopies test", ()=>{assert.deepEqual(librery.addBook(new Book( "I'm here",  "History",  5,  -7,  "01-02-2020")), { valid: false, errors: [ 'invalid minCopies' ] })})
test("legal expiresAt test", ()=>{assert.deepEqual(librery.addBook(new Book( "I'm here",  "History",  5,  7,  "01-22-2020")), { valid: false, errors: [ 'invalid expiresAt' ] })})

const book = librery.librery[0]

await test("remove book test", ()=>{
    assert.equal(librery.removeBook(book.id), `book [${book.id}] is removed.`)
})

await test("remove book test", ()=>{
    assert.equal(librery.removeBook(10), `book [10] is not exist.`)
})






