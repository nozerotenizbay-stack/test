function greet(name) {
  return `Привет, ${name}!`
}

function shout(name) {
  return `${greet(name).toUpperCase()}!!`
}

module.exports = { greet, shout }
