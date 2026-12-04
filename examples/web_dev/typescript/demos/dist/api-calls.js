"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function fetchWithPromises(name) {
    return fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
        .then((response) => {
        if (!response.ok)
            throw new Error(`HTTP error! Status: ${response.status}`);
        return response.json();
    })
        .then((data) => data)
        .catch((error) => { throw new Error(error.message); });
}
async function fetchWithAsyncAwait(name) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    if (!response.ok)
        throw new Error(`HTTP error! Status: ${response.status}`);
    const data = await response.json();
    return data;
}
console.log("Fetching with Promises:");
fetchWithPromises("pikachu")
    .then((pokemon) => console.log(pokemon))
    .catch((error) => console.error("Error fetching with Promises:", error.message));
class Pokemon {
    name;
    constructor(name) {
        this.name = name;
    }
}
//# sourceMappingURL=api-calls.js.map