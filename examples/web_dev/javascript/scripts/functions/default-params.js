// ---- Basic default parameter ----
function greet(name, greeting = "Hello") {
    console.log(`${greeting}, ${name}!`);
}
greet("Alex", "Good morning"); // "Good morning, Alex!"
greet("Alex");                 // "Hello, Alex!" — default kicks in

// ---- Default only applies for undefined, not other falsy values ----
function setVolume(level = 50) {
    console.log(`Volume set to: ${level}`);
}
setVolume(0);         // "Volume set to: 0" — 0 is a valid value, default NOT used
setVolume(null);      // "Volume set to: null" — null is passed through, default NOT used
setVolume(undefined); // "Volume set to: 50" — undefined triggers the default
setVolume();          // "Volume set to: 50" — omitted argument also triggers the default



// ---- The OLD way — manual default handling using || ----
// Problem: || treats 0 and "" as falsy, so the default activates unintentionally
function oldSetVolume(level) {
    level = level || 50; // Bug: passing 0 would incorrectly fall back to 50
    console.log(`Volume set to: ${level}`);
}
oldSetVolume(0); // "Volume set to: 50" — incorrect! 0 was a valid intended value






// ---- Default as an expression or function call ----
function generateId() {
    return Math.floor(Math.random() * 1000);
}
function createUser(name, id = generateId()) {
    // generateId() is called only if id is not provided
    console.log(`User: ${name}, ID: ${id}`);
}
createUser("Alex", 42); // "User: Alex, ID: 42"
createUser("Jordan");   // "User: Jordan, ID: 847" (random)

// ---- Default referencing an earlier parameter ----
// Parameters are evaluated left to right, so 'name' is available to 'greeting'
function personalizedGreet(name, greeting = `Hello, ${name}`) {
    // This function only prints out the value of 'greeting'. If we do not supply
    // a value to 'greeting' (i.e. it is undefined), then it actually uses the first
    // parameter 'name' in its default assignment. If we providee a value (see example
    // below 'personalizedGreet("Sam", "Welcome!")'. 'Greeting' is completely replaced
    // with the word 'Welcome!' - so this doesn't use the first parameter at all! )
    console.log(greeting);
}
personalizedGreet("Sam");              // "Hello, Sam" -> 'greeting' is our default parameter
                                        // we gave 'Sam' to the parameter 'name'
                                        // now 'greeting' uses the default value based on 'name'
                                        // i.e. `Hello, ${name}`
personalizedGreet("Sam", "Welcome!"); // "Welcome!" — custom greeting used instead




// ---- Showcasing the WRONG way — referencing a later parameter ----
function broken(a = b, b = 10) {
    // ReferenceError: Cannot access 'b' before initialization
    // Parameters are evaluated left to right — 'b' doesn't exist yet when 'a' is set
    console.log(a, b);
}

/*
    In JavaScript, there is nothing stopping users (other devs) from calling
    functions, and passing in the wrong argument datatypes, and/or not providing
    any arguments at all!

    In order to avoid this, it is best to use type guards and/or null/undefined reference
    checks in your functions which throw appropriate Errors to call out this bad
    usage of the function

    i.e.

    function safeFunction(param) {
        if (typeof param !== "number") {
            throw new TypeError("Expected a number for 'param'");
        }
        // rest of the function logic
        if (param === undefined) {
            throw new ReferenceError("Parameter 'param' is undefined");
        }
    }
*/