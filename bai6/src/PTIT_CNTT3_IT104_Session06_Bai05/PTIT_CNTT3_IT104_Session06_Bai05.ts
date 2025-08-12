interface changeSpeed{
    speedUp(): void;
    slowDown(): void;
    stop(): void;
}
class Vehicle implements changeSpeed {
    private speed: number;

    constructor(speed: number) {
        this.speed = speed;
    }

    speedUp(): void {
        this.speed += 10;
        console.log(`Vehicle speed increased to ${this.speed} km/h`);
    }

    slowDown(): void {
        if (this.speed >= 10) {
            this.speed -= 10;
            console.log(`Vehicle speed decreased to ${this.speed} km/h`);
        } else {
            console.log("Vehicle is already at minimum speed");
        }
    }

    stop(): void {
        this.speed = 0;
        console.log("Vehicle stopped");
    }
}

let vehicle = new Vehicle(30);
vehicle.speedUp();
vehicle.slowDown();
vehicle.stop();