const { greet } = require('./index');
const name = process.argv[2] || 'world';
console.log(greet(name));