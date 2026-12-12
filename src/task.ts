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

class User {
  public static noteBooks: NoteBook[] = [];
  constructor(
    public id: number,
    public name: string,
    public email: string,
    protected _password: string,
    public Phone: string,
    public age: number,
  ) {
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
  set password(newPass: string) {
    if (newPass.length < 5) throw new Error("Password is too short");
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
  createNoteBook(newNoteBook: NoteBook) {
    User.noteBooks.push(newNoteBook);
  }
  removeNote(noteId: number) {
    User.noteBooks = User.noteBooks.filter((n) => n.id != noteId);
  }
  getAll() {
    return User.noteBooks;
  }
}

class Admin extends User {
  constructor(
    id: number,
    name: string,
    email: string,
    _password: string,
    Phone: string,
    age: number,
    public isAdmin: boolean,
  ) {
    super(id, name, email, _password, Phone, age);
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
  constructor(
    public content: string,
    public id: number,
    public tittle: string,
    public userId: number,
  ) {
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
  static notes: Note[] = [];
  public static counter = 1;
  public id: number;
  constructor() {
    this.id = NoteBook.counter++;
  }

  createNote(content: string, id: number, tittle: string, userId: number) {
    let newNote = new Note(content, id, tittle, userId);
    NoteBook.notes.push(newNote);
  }
  removeNote(noteId: number) {
    NoteBook.notes = NoteBook.notes.filter((n) => n.id != noteId);
  }
  getall() {
    return NoteBook.notes;
  }
}
class Storage<T> {
  public data: T[] = [];
  public addItem(item: T) {
    this.data.push(item);
  }
  public removeItem(item: T) {
    const index = this.data.indexOf(item);
    if (index === -1) {
      console.log("item not found");
      return;
    }
    this.data.splice(index, 1);
  }
  public getAllItems() {
    return this.data;
  }
}
