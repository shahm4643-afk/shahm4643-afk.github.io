// Project Title
// Your Name
// Date
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

let myCar;

async function setup() {
  createCanvas(windowWidth, windowHeight);
 // myCar = new Vehicle("car", "kona");

  myCar = new Car("Kona");

  console.log(myCar.getName());
  console.log(myCar.getType());
}

function draw() {
  background(220);
}

class Vehicle {
  constructor(type, name) {
    this.type = type;
    this.name = name;
  }

  getName() {
    return this.name;
  }

  getType() {
    return this.type;
  }
}

class Car extends Vehicle {
  constructor(name) {
    super("car", name);

    getName() {
      return "this is a car called" + super.getName();
    }

  }
}