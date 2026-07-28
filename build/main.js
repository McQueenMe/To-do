const getUser = user => {
  const {
    name,
    age
  } = user;
  return `${name} is ${age} years old.`;
};
let example = new Array([1, 2, 3, 4]);
example.forEach(element => {
  console.log(element + 1);
});