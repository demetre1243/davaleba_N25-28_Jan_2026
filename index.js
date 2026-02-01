/*function sum(a, b) {
    return a + b;
}
console.log( sum(1, 2, 3, 4, 5) );
*/
/*
function sumAll(...args) {
    let sum = 0;

    for (let arg of args) sum += arg;

    return sum;
}

console.log( sumAll(1) );
console.log( sumAll(1, 2) );
console.log( sumAll(1, 2, 3) );
 */
/*
function showName() {
    console.log( arguments.length );
    console.log( arguments[0] );
    console.log( arguments[1] );

}

showName("Julius", "Caesar");

showName("Ilya");
 */
/*
let arr = [1, 2, 3];
let arrCopy = [...arr];
console.log(JSON.stringify(arr) === JSON.stringify(arrCopy));
console.log(arr === arrCopy);
arr.push(4);
console.log(arr);
console.log(arrCopy);
 */
/*
let obj = { a: 1, b: 2, c: 3 };

let objCopy = { ...obj };

console.log(JSON.stringify(obj) === JSON.stringify(objCopy));

console.log(obj === objCopy);

obj.d = 4;
console.log(JSON.stringify(obj));
console.log(JSON.stringify(objCopy));
 */
/*{
  let message = "Hello";
  console.log(message);
}

{
  let message = "Goodbye";
  console.log(message);
}
 */
/*function sayHiBye(firstName, lastName) {
  function getFullName() {
    return firstName + " " + lastName;
  }

  console.log("Hello, " + getFullName());
  console.log("Bye, " + getFullName());
}
 */
/*
function makeCounter() {
  let count = 0;

  return function() {
    return count++;
  };
}

let counter = makeCounter();

console.log(counter());
console.log(counter());
console.log(counter());

 */
/*
function f() {
  let value = 123;

  return function() {
    console.log(value);
  }
}

let g = f();
``

 */
/*
function f() {
  let value = 123;

  return function() {
    console.log(value);
  }
}

let g = f();

g = null;

 */
/*
function makeArmy() {
  let shooters = [];

  for (let i = 0; i < 10; i++) {
    let shooter = function() {
      console.log(i);
    };
    shooters.push(shooter);
  }

  return shooters;
}

let army = makeArmy();

army[0]();
army[1]();
army[2]();
 */
/*
function sayHi() {
    if (true) {
        var phrase = "Hello";
    }

    console.log(phrase);
}

sayHi();
 */
/*
(function() {
  console.log("Parentheses around the function");
})();

(function() {
  console.log("Parentheses around the whole thing");
}());

!function() {
  console.log("Bitwise NOT operator starts the expression");
}();

+function() {
  console.log("Unary plus starts the expression");
}();
 */
/*
const isSummer = false;
const fruits = {
  apple: 10,
  banana: 5,
  ...(isSummer ? { watermelon: 30 } : {}),
};
 */
/*
const isSummer = false;
const fruits = {
  apple: 10,
  banana: 5,
  ...(isSummer && { watermelon: 30 }),
};
 */
/*
const objectAssign = Object.assign(
  {
    set foo(val) {
      console.log(val);
    },
  },
  { foo: 1 },
);

const spread = {
  set foo(val) {
    console.log(val);
  },
  ...{ foo: 1 },
};

console.log(objectAssign);
console.log(spread);

 */
/*
const obj1 = { foo: "bar", x: 42 };
const obj2 = { foo: "baz", y: 13 };

const merge = (...objects) => ({ ...objects });

const mergedObj1 = merge(obj1, obj2);
console.log(mergedObj1);

const mergedObj2 = merge({}, obj1, obj2);
console.log(mergedObj2);
 */
/*
let arr = [1, 2, 3];
let arrCopy = [...arr];
console.log(JSON.stringify(arr) === JSON.stringify(arrCopy));
console.log(arr === arrCopy);
arr.push(4);
console.log(arr);
console.log(arrCopy);
 */
/*
let obj = { a: 1, b: 2, c: 3 };
let objCopy = { ...obj };
console.log(JSON.stringify(obj) === JSON.stringify(objCopy));
console.log(obj === objCopy);
obj.d = 4;
console.log(JSON.stringify(obj));
console.log(JSON.stringify(objCopy));
 */
/*
function makeArmy() {
  let shooters = [];
  for (let i = 0; i < 10; i++) {
    let shooter = function() {
      console.log(i);
    };
    shooters.push(shooter);
  }
  return shooters;
}
let army = makeArmy();
army[0]();
army[1]();
army[2]();
 */
/*
(function() {
  console.log("Parentheses around the function");
})();
(function() {
  console.log("Parentheses around the whole thing");
}());
!function() {
  console.log("Bitwise NOT operator starts the expression");
}();
+function() {
  console.log("Unary plus starts the expression");
}();
 */
/*
const objectAssign = Object.assign(
  {
    set foo(val) {
      console.log(val);
    },
  },
  { foo: 1 },
);
const spread = {
  set foo(val) {
    console.log(val);
  },
  ...{ foo: 1 },
};
console.log(objectAssign);
console.log(spread);
 */
