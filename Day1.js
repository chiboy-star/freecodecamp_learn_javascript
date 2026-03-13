// Examples of integers
console.log(3);
console.log(5);
console.log(-67);
// Examples of floating point numbers
console.log(3.14);
console.log(7.2);
console.log(-14.5);
//String
console.log("I love to code!");
console.log('I love to code!');
//let keyword
let age;
console.log(age); // undefined
age = 25;
console.log(age);
//const keyword
const maxScore = 100;
console.log(maxScore); // 100

//
/*In JavaScript, a string is a sequence of characters used to represent text data. Strings are one of the primitive data types in the language, along with numbers, booleans, null, and undefined. */
let singleQuotes = 'This is a string';
console.log(singleQuotes);
let doubleQuotes = "This is also a string";
console.log(doubleQuotes);

let developer = "Jessica";
console.log(developer);
developer = "Quincy";
console.log(developer);
//concatenation
let firstName = "John";
let lastName = "Doe";
let fullName = firstName + " " + lastName; 
console.log(fullName); // John Doe

let greeting = 'Hello';
greeting += ', John!';
console.log(greeting); // "Hello, John!"

let str1 = 'Hello';
let str2 = 'World';
let result = str1.concat(' ', str2); 
console.log(result); // Hello World


// I am a single line comment in JavaScript
/*
 I am a multiline comment.
 This is helpful for longer explanations.
*/