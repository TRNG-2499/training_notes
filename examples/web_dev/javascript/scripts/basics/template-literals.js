/*
  You can declare strings with three symbols in JavaScript
  "" - double quotes: used for simple string literals
  '' - single quotes: used for simple string literals - common with JSON strings
  `` - backticks (template literals): used to embed expressions within strings
*/

const firstName = "Alex";
const messageCount = 5;

// ---- The old way — string concatenation ----
// Works, but hard to read and easy to misplace a space or quote
const oldGreeting = "Hello, " + firstName + "! You have " + messageCount + " messages.";
console.log(oldGreeting);

// ---- Template literal version — much cleaner ----
// Syntax: use a backtick to start/end the string, and ${} to embed expressions
const greeting = `Hello, ${firstName}! You have ${messageCount} messages.`;
console.log(greeting);

// ---- Expressions inside ${} — not just variables ----
const a = 10;
const b = 3;
console.log(`Sum: ${a + b}`);           // Arithmetic
console.log(`Is even: ${a % 2 === 0}`); // Boolean expression
console.log(`Upper: ${firstName.toUpperCase()}`); // Function call

// ---- Ternary inside a template literal ----
const isLoggedIn = false;
console.log(`Status: ${isLoggedIn ? "Online" : "Offline"}`);

// ---- Multi-line strings ----
// Old way — requires \n and concatenation
const oldMultiLine = "Line one\n" + "Line two\n" + "Line three";

// Template literal — just press enter, whitespace is preserved as-is
const multiLine = `Line one
Line two
Line three`;
console.log(multiLine);

// ---- Tagged templates — awareness-level example ----
// The following example is a more 'advanced' use of template literals, when
// combined with the REST operator (...values).
// A tag function receives the string parts and interpolated values separately
function highlight(strings, ...values) {
  return strings.reduce((result, str, i) => {
    return result + str + (values[i] !== undefined ? `[${values[i]}]` : "");
  }, "");
}
const item = "JavaScript";
const score = 95;
console.log(highlight`You scored ${score} on the ${item} quiz.`);
// "You scored [95] on the [JavaScript] quiz."
// Tagged templates are worth knowing exist — you'll see them in libraries
// before you'll need to write one yourself



/*
  To explain the use of the '=>' above.

  That is crreating and using an Arrow function.

  An arrow function is a concise syntax for writing function expressions (think 'lambda' in Java)

  Arrow functions are useful when another function expects a callback function as an argument

  A callback function is a function that is passed as an argument to another function and is 
  executed at a later time.

  for example:

  // 'callback' is a parameter, whose value is expected to be a function - we can then invoke that
    // callback function within 'caller' at some time...
  function caller(callback) {
    // does some stuff...

    callback();
  }

  caller ( () => { 
      console.log("called the callback function inside of 'caller()'");
    }
  );
*/