const { greet, shout } = require('./greeting')

const name = process.argv[2] ?? 'мир'
const isShout = process.argv.includes('--shout')

console.log(isShout ? shout(name) : greet(name))
