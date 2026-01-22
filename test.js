const {add, multiply} = require('./test1')
const axios = require('axios')
function calculate(a, b, operation) {
    console.log("Calculating...");
    const result = axios.get('url');
    return operation(a, b); // The callback is executed here
}


console.log(calculate(5, 3, add));      // Output: 8
console.log(calculate(5, 3, multiply)); // Output: 15

