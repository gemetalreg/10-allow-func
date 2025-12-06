class User {
  @allowFunc((a: number) => a > 0)
  age: number = 30;
}




const person = new User();
console.log(person.age); // 30

person.age = 0;
console.log(person); // 30 (unchanged)

person.age = 20;
console.log(person.age); // 20