"use strict";
// 1. Base Class – User (1 Mark)
// Create a class called User. The class should contain the following properties:
// • Id (number)
// • name (String)
// • email(String)
// • Password (String)
// • Phone (String)
// • age (Number ) (Must be between 18 and 60)
// Requirements:  Use appropriate access modifiers (public, private, protected).  Create a method called displayInfo()that prints the user's information. 2. Inheritance – Admin User (1 Mark)
// Create a class called Admin that extends the User class. Requirements:  The Admin class should include a method that allows the admin to
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    id;
    name;
    email;
    _password;
    Phone;
    age;
    static noteBooks = [];
    constructor(id, name, email, _password, Phone, age) {
        this.id = id;
        this.name = name;
        this.email = email;
        this._password = _password;
        this.Phone = Phone;
        this.age = age;
        this.id = id;
        this.name = name;
        this.email = email;
        this._password = _password;
        this.Phone = Phone;
        this.age = age;
    }
    get password() {
        return this._password;
    }
    set password(newPass) {
        if (newPass.length < 5)
            throw new Error("Password is too short");
        this._password = newPass;
    }
    displayInfo() {
        return {
            id: this.id,
            name: this.name,
            email: this.email,
            _password: this._password,
            Phone: this.Phone,
            age: this.age,
        };
    }
    createNoteBook(newNoteBook) {
        User.noteBooks.push(newNoteBook);
    }
    removeNote(noteId) {
        User.noteBooks = User.noteBooks.filter((n) => n.id != noteId);
    }
    getAll() {
        return User.noteBooks;
    }
}
class Admin extends User {
    isAdmin;
    constructor(id, name, email, _password, Phone, age, isAdmin) {
        super(id, name, email, _password, Phone, age);
        this.isAdmin = isAdmin;
        this.isAdmin = isAdmin;
    }
    displayInfo() {
        return {
            id: this.id,
            name: this.name,
            email: this.email,
            _password: this._password,
            Phone: this.Phone,
            age: this.age,
            isAdmin: this.isAdmin,
        };
    }
}
class Note {
    content;
    id;
    tittle;
    userId;
    constructor(content, id, tittle, userId) {
        this.content = content;
        this.id = id;
        this.tittle = tittle;
        this.userId = userId;
        this.content = content;
        this.id = id;
        this.tittle = tittle;
        this.userId = userId;
    }
    preview() {
        return {
            tittle: this.tittle,
            content: this.content,
            owner: this.userId,
        };
    }
}
class NoteBook {
    static notes = [];
    static counter = 1;
    id;
    constructor() {
        this.id = NoteBook.counter++;
    }
    createNote(content, id, tittle, userId) {
        let newNote = new Note(content, id, tittle, userId);
        NoteBook.notes.push(newNote);
    }
    removeNote(noteId) {
        NoteBook.notes = NoteBook.notes.filter((n) => n.id != noteId);
    }
    getall() {
        return NoteBook.notes;
    }
}
let user = new User(1, "hamo", "mmmm", "1234", "65657565", 21);
let book = new NoteBook();
let book2 = new NoteBook();
let book3 = new NoteBook();
console.log(book);
console.log(book2);
console.log(book3);
//# sourceMappingURL=task.js.map