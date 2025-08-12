abstract class Job{
    abstract printType(): void;
    abstract calculateSalary(): number;
}

class FullTimeJob extends Job {

    printType(): void {
        console.log("Full-time job");
    }

    calculateSalary(): number {
        return 10000000;
    }
}

class PartTimeJob extends Job {
        workingHours: number;
    constructor(workingHours: number) {
        super();
        this.workingHours = workingHours;
    }

    printType(): void {
        console.log("Part-time job");
    }

    calculateSalary(): number {
        return 30000 * this.workingHours;
    }
}
