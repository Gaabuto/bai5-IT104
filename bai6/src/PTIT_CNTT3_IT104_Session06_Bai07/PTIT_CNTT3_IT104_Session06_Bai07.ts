class Student1 {
    private id: number;
    private name: string;

    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }

    setId(id: number): void {
        this.id = id;
    }

    setName(name: string): void {
        this.name = name;
    }

    getId(): number {
        return this.id;
    }

    getName(): string {
        return this.name;
    }
}


let allStudents1: Student1[] = [];

class Classroom1 {
    newName:string;
    students: Student1[] = [];

    constructor() {
        this.students = [];
    }

    
    addStudent(student: Student1): void {
        this.students.push(student);
    }

    
    filterStudentById(id: number): Student1 | undefined {
        return this.students.find(student => student.getId() === id);
    }

    
    addStudentToClassroom(id: number): void {
        let index = allStudents1.findIndex(student => student.getId() === id);
        if (index !== -1) {
            let student = allStudents1[index];
            this.students.push(student);
            allStudents1.splice(index, 1); 
        } else {
            console.log(`Student with ID ${id} not found`);
        }
    }
    removeStudentOutClass(id: number): void {
        let index = this.students.findIndex(student => student.getId() === id);
        if (index !== -1) {
            let student = this.students[index];
            allStudents1.push(student);
            this.students.splice(index, 1);
        } else {
            console.log(`Student with ID ${id} not found in class`);
        }
    }
    editStudent(id:number, newName:string): void {
        let student = this.filterStudentById(id);
        if (student) {
            student.setName(newName);
        } else {
            console.log(`Student with ID ${id} not found`);
        }
    }
}


allStudents1.push(new Student1(7, "Vũ"));
allStudents1.push(new Student1(8, "Đạo"));
allStudents1.push(new Student1(9, "Công"));
allStudents1.push(new Student1(10, "Thành"));
allStudents1.push(new Student1(11, "Quang"));
allStudents1.push(new Student1(12, "Dũng"));


let classC = new Classroom1();
let classD = new Classroom1();


classC.addStudentToClassroom(7);
classC.addStudentToClassroom(8);
classC.addStudentToClassroom(9);

classD.addStudentToClassroom(10);
classD.addStudentToClassroom(11);
classD.addStudentToClassroom(12);

classD.removeStudentOutClass(12);
classC.editStudent(8, "Nguyễn Văn A");

