function greet(name) {
  return `Привет, ${name}!`
}

const name = process.argv[2] ?? 'мир'
console.log(greet(name))
