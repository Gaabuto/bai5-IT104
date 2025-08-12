abstract class Shape{
    abstract getName(): string;
    abstract getSize(): number;
}

class Rectangle extends Shape {
    name: string;
    width: number;
    height: number;

    constructor(name: string, width: number, height: number) {
        super();
        this.name = name;
        this.width = width;
        this.height = height;
    }

    getName(): string {
        return this.name;
    }

    getSize(): number {
        return this.width * this.height;
    }
}