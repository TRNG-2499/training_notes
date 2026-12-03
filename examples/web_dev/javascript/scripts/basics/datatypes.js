// dataDetails is a custom function [see below] that will print information about the data you give it. Including the typeof the data
function dataDetails(data) {
    console.log(`Input Value is: ${data} it is of type: ${typeof data}`);
}

console.log("::: BOOLEANS :::");
dataDetails(true);  // Boolean value True
dataDetails(false); // Boolean value false
dataDetails(1>100); // Boolean value: false
dataDetails(1<100); // Boolean value: true
dataDetails(100>100);   // 100 is not greater than itself
dataDetails(100<100);   // 100 is not less than itself either...
dataDetails(100<=100); // true
dataDetails(100>=100); // true

console.log("::: NUMBERS :::");
dataDetails(100);
dataDetails(3.14);
dataDetails(1/0);   // Infinity
dataDetails(-1/0);  // -Infinity
dataDetails(0/0);   // NaN - 'Not a Number' >> This is due to type conversion...More on this later
dataDetails(16*"apples"); // A mathematical operation on a number, and something that is NOT a number will result in NaN (Not a Number)
dataDetails(0);

let infinite = Infinity;
dataDetails(infinite);

/* 
    There is a limit to the size of numbers in Javascript... There is built-in functionality to display those size limits using Number.MAX_VALUE and Number.MIN_VALUE respectively 
*/
dataDetails(Number.MAX_VALUE); 
dataDetails(Number.MIN_VALUE);
dataDetails(Number.MAX_VALUE * 2);

/* 
    BigInt allows Javascript to view numbers beyond the normally allowed maximum and minimum values for numbers. - BigInt is not widely used, but it is important to discuss them in case you run into them.

    BigInt values can either by produced using BigInt(number) and passing a number between the parenthesis. Or by using the letter 'n' to indicate a BigInt.

    NOTE: BigInt and Numbers are different datatypes, and as such, cannot be combined 

    '**' is used to indicate exponent values
*/
console.log("::: BIG INT :::");
let bigInt = BigInt(2) * 10n**1000n;    // here, '**' indicates 10 to the 1000th power
dataDetails(bigInt);
bigInt = BigInt(Number.MAX_VALUE) * 5n;
dataDetails(bigInt);

console.log("::: STRINGS :::");
dataDetails("word");
dataDetails(100 + "apples");
dataDetails("Hello" + " World " + 25 + 15);   // Type conversion with concatenation. All numbers (and any data type for that matter) is treated as a string
dataDetails("Coding" + " Adventures! " + (25 + 15)); // To prevent type conversion before the concatenation, we can place numbers in parenthesis
dataDetails("");    // an empty string is still a string

/*
    Objects and Arrays are a special type of variable which allows us to hold onto multiple pieces of information in a single place. We will discuss this in more detail later...
*/
console.log("::: OBJECTS :::");
dataDetails( [1,15,68] ); // This is an array
dataDetails( [] );   // This is an empty array
dataDetails( {name: "joseph", age: 30} ); // this will print as '[object Object]' because that is how Javascript tries to convert this to a String. More on objects later...

console.log("::: 'NO-VALUE' TYPES :::");
dataDetails(null);      // this is null - no value
dataDetails(undefined); // this is undefined - not enough information to determine its value
let nothing = null;
dataDetails(nothing);
let undef;
dataDetails(undef);


console.log("::: SYMBOL :::");
// Symbol — always unique, even with the same description
const sym1 = Symbol("id");
const sym2 = Symbol("id");
console.log(sym1 === sym2); // false — each Symbol() call is unique
// dataDetails(sym1);  // Note: You cannot convert a Symbol to a string. So this throws an error.
                    // This is because Symbols are meant to be unique identifiers, and not meant to be converted to strings.

// Common use case: using a Symbol as a "hidden" object key
const secretKey = Symbol("secret");

// Note: this user object has two properties defined, one 'name' and one using the 'secretKey' symbol.
// You can use a for-in loop to iterate through the properties of this object, but the secretKey (symbol)
// will not be included in the iteration.
// If you want to iterate through the object using a for-of loop, you will need to define a custom iterator
// for the object.
const user = {
  name: "Alex",
  [secretKey]: "Internal data not meant for normal iteration",
};

// Using the for-in loop, we can iterate through properties on an object
// Note that 'symbol' keys are not included in the for-in loop iteration.
for (let key in user) {
    console.log(key + ": " + user[key]);
}