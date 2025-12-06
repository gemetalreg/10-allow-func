class User {
  @allowFunc((a: number) => a > 0)
  age: number = 30;
}

function allowFunc(f: (a: number) => boolean) {
  return (
    target: Object,
    propertyKey: string | symbol 
  ) => {
    const privateKey = `_${String(propertyKey)}`;
    
    const initialValue = (target as any)[propertyKey];
    
    const setter = function(this: any, newValue: number) {
      if (f(newValue)) {
        this[privateKey] = newValue;
      } 
    };

    const getter = function(this: any) {
      return (this[privateKey] !== undefined) ? this[privateKey] : initialValue;
    };

    if (delete (target as any)[propertyKey]) {
      Object.defineProperty(target, propertyKey, {
        get: getter,
        set: setter,
        enumerable: true,
        configurable: true
      });
    }
  };
}


const person = new User();
console.log(person.age); // 30

person.age = 0;
console.log(person); // 30 (unchanged)

person.age = 20;
console.log(person.age); // 20