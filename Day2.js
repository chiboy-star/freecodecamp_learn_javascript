let example = "Hello";
console.log(example)
example = 42;
console.log(example)
/*
The flexibility of dynamic typing makes JavaScript more 
forgiving and easy to work with for quick scripting
 */


let num = 42;
console.log(typeof num); // "number"

let isUserLoggedIn = true;
console.log(typeof isUserLoggedIn); // "boolean"

let exampleVariable = null;
console.log(typeof exampleVariable); // "object"
/**
 * 
 * In this example, we have a variable called exampleVariable and have assigned it the value of null. But when we use the typeof operator, it returns the string object.

This is widely considered a bug in JavaScript, dating back to its early days. The reason for this behavior is rooted in the way JavaScript was originally designed.

When the language was first implemented, values like null were represented as a special type of object, leading to this unexpected result.

Unfortunately, this has become a part of the language, and while it's confusing, it's something you'll need to be aware of.
 */

let pet = {
  name: "Fluffy",
  age: 3,
  type: "dog"
};

const crypticKey1= Symbol("saltNpepper");
const crypticKey2= Symbol("saltNpepper");
console.log(crypticKey1 === crypticKey2); // false
//Indexing
let greeting = "hello";
console.log(greeting[1]); // "e"

console.log(greeting[greeting.length - 1]); // "o"

let firstTwo = greeting[0] + greeting[1]; // "he"
console.log(firstTwo);

let poem = "Roses are red,\nViolets are blue,\nJavaScript is fun,\nAnd so are you.";
console.log(poem);

let statement = "She said, \"Hello!\"";
console.log(statement); // She said, "Hello!"

let quote = 'It\'s a beautiful day!';
console.log(quote); // It's a beautiful day!

const name = "Alice";
greeting = `Hello, ${name}!`;
let age = 

console.log(greeting);

const message = "My name is " + name + " and I am " + age + " years old.";
console.log(message); 

const song = "Bohemian Rhapsody";
const score = 9.5;
const highestScore = 10;
const output = `One of my favorite songs is "${song}". I rated it ${
  (score / highestScore) * 100
}%.`;
console.log(output); 


let sentence = "JavaScript is awesome!";
let position = sentence.indexOf("awesome!");
console.log(position); // 14

position = sentence.indexOf("fantastic");
console.log(position); // -1

position = sentence.indexOf("JavaScript", 10);
console.log(position); //0

