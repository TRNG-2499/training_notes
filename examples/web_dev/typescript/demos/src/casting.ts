// 'unknown' is a special type in TypeScript, it means 'I don't quite know
// what type it is - you figure it out during runtime!'

// Basic casting with "as" syntax (preferred)
let someValue: any = 1;

// Without casting, TypeScript won't allow string-specific
// operations on a value typed as "unknown"
// In theory - we could combine the 'as' clause / casting with other
// type checking beavior in a function...
let strLength: number = (someValue as string).length;



// Angle-bracket syntax (equivalent to "as", but avoid in .tsx files)
let anotherValue: unknown = "another string";
let strLengthAlt: number = (<string>anotherValue).length;







// Without a cast, TS types 'document.getElementById' as "HTMLElement | null",
// so it won't allow access to input-specific properties like .value
// To gain access to Input Element properties, we need to cast the result of
// getElementById to 'HTMLInputElement'
const inputElement = document.getElementById("email-input") as HTMLInputElement;
console.log(inputElement.value);

