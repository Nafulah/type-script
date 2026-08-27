//Defining Vehicle interface
interface Vehicle{
    make: string;
    model: string;
    year: number;
    start(): void;
}
//Class implementing Vehicle
class Car implements Vehicle{
    make: string;
    model: string;
    year: number;
    
    constructor(make: string, model:string, year: number){
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start(): void {
        console.log("Car engine started");
    }
}
 // Create instance
const myCar = new Car("Toyota", "Corolla", 2020);
// Call start method
myCar.start();
