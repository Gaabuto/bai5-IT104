class Book{
    id:number;
    title:string;
    author:string;
    stock:number;
    status:string;
    constructor(id:number, title:string, author:string, stock:number, status:string){
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
}

class LendedBook{
    memberId:number;
    bookId:number;
    dueDate:Date;

    constructor(memberId:number, bookId:number, dueDate:Date){
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}

class Member extends LendedBook{
    id:number;
    name:string;
    contact:number;
    status:string;
    constructor(id:number, name:string, contact:number, status:string, memberId:number, bookId:number, dueDate:Date){
        super(memberId, bookId, dueDate);
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.status = status;
    }   
}

class Library {
    books: Book[] = [];
    members: Member[] = [];
    constructor() {
        this.books = [];
        this.members = [];
    }
    addBook(book: Book): void {
        this.books.push(book);
    }
    showBooks(): void {
        console.log("Books in the library:");
        this.books.forEach(book => {
            console.log(`- ${book.title} by ${book.author}`);
        });
    }

    // bai 9
    registerMember(member: Member): void {
        this.members.push(member);
    }
    blockMember(memberId: number): void {
        let member = this.members.find(m => m.id === memberId);
        if (member) {
            member.status = "blocked";
            console.log(`Member ${member.name} has been blocked.`);
        } else {
            console.log("Member not found.");
        }
    }
    showMembers(): void {
        console.log("All members:");
        this.members.forEach(member => {
            console.log(`- ${member.name} (ID: ${member.id})`);
        });
    }
}