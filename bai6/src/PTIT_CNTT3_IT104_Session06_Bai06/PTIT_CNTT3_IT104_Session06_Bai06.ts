class Student {
    private id:number;
    private name:string;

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

let allStudents: Student[] = [];

class Classroom {
    students: Student[] = [];
    constructor() {
        this.students = [];
    }
    addStudent(student: Student): void {
        this.students.push(student);
    }
    filterStudentById(id: number): Student | undefined {
        return this.students.find(student => student.getId() === id);
    }

    addStudentToClassroom(id:number): void {
    let index = allStudents.findIndex(student => student.getId() === id);
    if (index !== -1) {
        let student = allStudents[index];
        this.students.push(student);
        allStudents.splice(index, 1);
    }else{
        console.log("Student not found");
    }
}

}


allStudents.push(new Student(1, "An"));
allStudents.push(new Student(2, "Bình"));
allStudents.push(new Student(3, "Châu"));
allStudents.push(new Student(4, "Dũng"));
allStudents.push(new Student(5, "Hà"));
allStudents.push(new Student(6, "Lan"));


let classA = new Classroom();
let classB = new Classroom();


classA.addStudentToClassroom(1);
classA.addStudentToClassroom(2);
classA.addStudentToClassroom(3);

classB.addStudentToClassroom(4);
classB.addStudentToClassroom(5);
classB.addStudentToClassroom(6);
