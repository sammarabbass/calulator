// DATA TYPES
// PRIMITIVE DATA TYPES
let x = "Hello, World!"; // String
console.log(typeof x); // Output: string
let a= 40; // Number
console.log(typeof a); // Output: number
let b=true; // Boolean
console.log(typeof b); // Output: boolean
let c= null; // Null
console.log(typeof c);
let d= undefined; // Undefined
console.log(typeof d);
let e=123n;
console.log(typeof e); // Output: bigint
let f=Symbol("id");
console.log(typeof f); // Output: symbol
let g=BigInt(9007199254741991);
console.log(typeof g); // Output: bigint
// NON-PRIMITIVE DATA TYPES
let h={name: "John", age: 30}; // Object
console.log(typeof h);
let i=[1, 2, 3, 4, 5]; // Array
console.log(typeof i);
// Show mutability difference:
let str = "Hello";
str[1] = "Z"; // Attempt to change first character
console.log(str); // Output: Hello (strings are immutable)
let arr = [1, 2, 3];
arr[0] = 10; // Change first element
console.log(arr); // Output: [10, 2, 3] (arrays are mutable)
let obj = {key: "value"};
obj.key = "newValue"; // Change property value
console.log(obj); // Output: {key: "newValue"} (objects are mutable)
let boolean = true;
boolean = false; // Change boolean value
console.log(boolean); // Output: false (booleans are mutable)
// mutable values can be changed after their creation, while immutable values cannot be altered.
// const { name , age} = { name: "sammy" , age: 25 };
// name = "sammart" // This will throw an error because strings are immutable and 'name' is a constant
// age = 30; // This will throw an error because numbers are immutable and 'age' is a constant
// console.log(name);
// console.log(age);



let str1 = "Hello";
str1 [0] = "J"
console.log(str1); // Output: Hello
// strings are immutable
let z="5";
m=5;
console.log(z==m); // Output: true
console.log(z===m); // Output: false because === checks for both value and type that is why it returns false



// postfix increment operator
let k=20;
console.log(k++);
console.log(k++);
// that is postfix increment operator first returns the current value and then after printing increments it by 1

// prefix increment operator
let l=30;
console.log(++l);
// that is prefix increment operator first increments the value by 1 and then returns the incremented value

const originalPrice = 100; // Example original price
const discountPercentage = 20; // 20% discount

const discountAmount = originalPrice * (discountPercentage / 100);
// discountAmount will be 20
const finalPrice = originalPrice - discountAmount;
console.log(`The final price after a ${discountPercentage}% discount is $${finalPrice}.`); 
// Output: The final price after a 20% discount is $80.

let originalprice1=100;
let discountpercentage1=15;
let discountamount1=originalprice1*(discountpercentage1/100);
let finalprice1=originalprice1-discountamount1;
console.log(`The final price after a ${discountpercentage1}% discount is $${finalprice1}.`);
let myprice=200;
let yourprice=29;
let discountpercentage=myprice*(yourprice/100);
let finalprice=myprice-discountpercentage; 
console.log(`This is original price ${myprice}% this is  discount price ${finalprice}%.`);


let name= prompt("Enter your name:");
    alert(`Hello, ${name}! ASLAM-E-ALAIKUM.`);


let ture= prompt("do you want to delete this file?");
if (ture==="yes"){
    alert("file deleted successfully");
} else {
    if (ture==="no"){
        alert("file deletion canceled");
    }
}


// let s=20;
// console.log(s%3); // Output: 2
// console.log(s-4); // Output: 16
// console.log(s+6);
// console.log(s*2); // Output: 40
// console.log(s/4); // Output: 5
// console.log(s**2); // Output: 400
// console.log(s++); // Output: 20
// console.log(++s); // Output: 22
// console.log(s--); // Output: 22
// console.log(--s); // Output: 20

let username = prompt("Enter username:");
if(username === "sammar" || username === "admin") {
let password = prompt("Enter password:");
if(password === "1234" || password === "admin123") {
    alert("Login Successful");
} else{
    alert("Incorrect Password");
} 
} else {
    alert("Invalid User");
}   


let num1 = Number(prompt("enter first oprends"));
let operator=prompt("enter operator to operate the fisrt and second value");
let num2=Number(prompt("enter second oprends"));


let result;

if(operator === "+"){
    result = num1 + num2;
}

else if (operator === "-"){
    result = num1 - num2;
}

else if(operator === "*"){
    result = num1 * num2;
}

else if(operator === "/"){
    result = num1 / num2;
}

else if(operator === "%"){
    result = num1 % num2; 
}

else {
    alert("invalid value");
}

alert(result)

console.log(result);



alert("⚠️ Warning: You are about to exit!");



