// OOP Balls
class Ball {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.dx = random(-5, 5);
    this.dy = random(-5, 5);
    this.radius = random(35, 40); 
    this.r = random(255);
    this.g = random(255);
    this.b = random(255);
  }

  display() {
    noStroke();
    fill(this.r, this.g, this.b);
    circle(this.x, this.y, this.radius * 2);
  }

  move() {
    this.x += this.dx;
    this.y += this.dy;


    if (this.x > width + this.radius) {
      this.x = -this.radius;
    }
    if (this.x < 0 - this.radius) {
      this.x = width + this.radius;
    }
    if (this.y > height + this.radius) {
      this.y = -this.radius;
    }
    if (this.y < 0 - this.radius) {
      this.y = height + this.radius;
    }
  }

  bounceOff(OtherBall) { 
    let radiiSum = this.radius + OtherBall.radius;
    let distanceApart = dist(this.x, this.y, OtherBall.x, OtherBall.y);
    if (radiiSum >= distanceApart) {

      let tempX = this.dx;
      let tempY = this.dy;

      this.dx = OtherBall.dx;
      this.dy = OtherBall.dy;

      OtherBall.dx = tempX;
      OtherBall.dy = tempY;


      // this.r = 255;
      // this.g = 0;
      // this.b = 0;
      // OtherBall.r = 255;
      // OtherBall.g = 0;
      // OtherBall.b = 0;
    }
  }
}

let ballArray = [];

function setup() { 
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(220); 
  for (let someBall of ballArray) {
    someBall.move();   
    for (let OtherBall of ballArray) {
      if (someBall !== OtherBall) {     
        someBall.bounceOff(OtherBall);   
      }
    }
    someBall.display(); 
  }
}

function mousePressed() {
  let someBall = new Ball(mouseX, mouseY);
  ballArray.push(someBall);
}
