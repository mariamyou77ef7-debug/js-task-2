//part 111
//1 
let x = 10;

function test() {
let x = 20;
console.log(x); //20 inside the fuction x =20
}
test(); 
console.log(x);//10  outside x = 10


//2

if (true) {
var a = 1;

}
console.log(a); //1 = true



//3

let count = 0;
function increase() {
count = count + 1;
}
function reset() {
let count = 0; 
}
increase(); //1
increase(); //2
reset(); //0
console.log(count); //2 الكونت اللي برا مش جوا الريست

// 4

function addAndPrint(a, b) {
console.log(a + b); // 2 + 3 =5 جوا الفنكشن
}
let result = addAndPrint(2, 3);
console.log(result); //unde مقالش اعمل ايه بال 2 و 3 في الرسالت في هتبقا غير معرفه


//5



// 6
function check(n) {
if (n > 10) {
return "Big";
}
console.log("Checking..."); //big
return "Small";
}
console.log(check(50)); //checking
console.log(check(5)); //small

//part 2
//1

function isEven(n) {
return n % 2 === 0;
}

for (let i = 1; i <= 20; i++) {
if (isEven(i)) {
console.log(i);
  }
}

//2
function maxOfThree(a, b, c) {
return Math.max(a, b, c);
}

console.log(maxOfThree(3, 9, 5));  // 9
console.log(maxOfThree(10, 2, 7)); // 10
console.log(maxOfThree(4, 4, 8));  // 8

//3

function getGrade(degree) {
if (degree < 0 || degree > 100) {
    return "Invalid degree";
  }
if (degree >= 90) {
    return "Excellent";
  }
if (degree >= 80) {
    return "Very Good";
  }
if (degree >= 70) {
    return "Good";
  }
if (degree >= 50) {
    return "Pass";
  }
  return "Fail";
}

//4

function calculate(a, b, operator) {
switch (operator) {
    case "+":
    return a + b;
    case "-":
    return a - b;
    case "*":
    return a * b;
    case "/":
      if (b === 0) return "Cannot divide by zero";
      return a / b;
    case "%":
      if (b === 0) return "Cannot divide by zero";
      return a % b;
    default:
      return "Unknown operator";
  }
}

function sumRange(start, end) {
let sum = 0;
for (let i = start; i <= end; i++) {
    sum += i;
  }
return sum;
}

console.log(sumRange(1, 5)); // 15

//6
function factorial(n) {
let result = 1;
for (let i = 2; i <= n; i++) {
    result *= i;
  }
return result;
}

console.log(factorial(5)); // 120
console.log(factorial(0)); // 1

//7

function power(base, exponent = 2) {
  let result = 1;
  for (let i = 0; i < exponent; i++) {
    result *= base;
  }
  return result;
}

console.log(power(3));    // 9
console.log(power(2, 5)); // 32


//8

function countDigits(num) {
  if (num === 0) return 1;

  let count = 0;
  while (num > 0) {
    num = (num - (num % 10)) / 10;
    count++;
  }
  return count;
}

console.log(countDigits(12345)); 
console.log(countDigits(7));     

//9

function isPrime(n) {
  if (n < 2) return false;

  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
}

function printPrimes(limit) {
  for (let i = 2; i <= limit; i++) {
    if (isPrime(i)) {
      console.log(i);
    }
  }
}

printPrimes(10); 


//10

