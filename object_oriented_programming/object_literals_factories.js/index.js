// =================== OBJECT LITERALS ==================== //
const circle = {
  // properties
  radius: 1,
  center: {
    x: 0,
    y: 0,
  },
  // methods
  draw: function () {
    console.log("drawing circle based on circle props");
  },
};

console.log("OBJECT LITERAL EXAMPLE ----------------------");
circle.draw();
console.log(circle.radius);
console.log(circle.center);

// =================== FACTORY FUNCTIONS ==================== //
const createCircle = (radius, xPos, yPos, consoleMSG) => {
  return {
    radius: radius,
    center: {
      x: xPos,
      y: yPos,
    },
    draw: function () {
      console.log(consoleMSG);
    },
  };
};

const anotherCircle = createCircle(
  2,
  1,
  0,
  "drawing circle based on circle props",
);
console.log("\nFACTORY FUNCTIONS EXAMPLE -------------------");
anotherCircle.draw();
console.log(anotherCircle.radius);
console.log(anotherCircle.center);

// =================== CONSTRUCTOR FUNCTIONS ==================== //
function CircleCF(radius, xPos, yPos, consoleMSG) {
  // console.log("this: ", this);  will print empty object of CircleCF: {}

  this.radius = radius;
  this.center = {
    x: xPos,
    y: yPos,
  };
  this.draw = function () {
    console.log(consoleMSG);
  };
}

const anotherCircleAgain = new CircleCF(
  3,
  2,
  2,
  "drawing circle based on circle props",
);
console.log("\nCONSTRCUTOR FUNCTIONS EXAMPLE -------------------");
anotherCircleAgain.draw();
console.log(anotherCircleAgain.radius);
console.log(anotherCircleAgain.center);
