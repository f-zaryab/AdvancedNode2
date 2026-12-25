# Objects

## Creating Objects

A simple way to create an object is using object literal. For example,

```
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

console.log("Printing circle properties: ");
circle.draw(); // drawing circle based on circle props
console.log(circle.radius); // 1
console.log(circle.center); // { x: 0, y: 0 }
```

## Factories and Constructors

### Factory Function

If there are multiple circles to be created, the only option we have to copy and paste the the same code with different name and properties, thus violating DRY principle. What we can do to avoid repetition is to create a custom function which would generate the circle with different properties, thus increasing usability.
This is an example of FACTORY FUNCTION

```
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
```

### Constructor Function

Based on sonewhat similar view, JS have "classes". These are not actual classes but JS way of defining classes. These classes originate from the concept of CONSTRUCTOR FUNCTIONS:

```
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
```

this keyword indicates reference to current instance of the object. Interetsing enough if we remove keyword "new" on line 119, this would refer to global window rather than the instance. And we may end up modifying any property or method in global scope.

When we add new, what happens:

- First, this new operator will create an empty object
- Then it will set "this" to point to new created object
- And then it will return that newly created object from this function (CircleCF) and therfore no return statement is added at the end.

At the end of the day, both Factory Functions and Constructor functions are regular Javascript functions.

## Primitives and Reference Types

## Working with Properties

## Private Properties

## Getters/Setters
