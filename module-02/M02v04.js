// Some

const numbers = [1, 5, 3, 6, 5];
const evenNumber= numbers.some((numbers)=>numbers % 2 === 0)
// console.log(evenNumber);

const currentUserRoles = ["user", "editor","admin"];

const featureAccessRoles = ["admin", "manager"];

const canAccess= currentUserRoles.some((role)=>featureAccessRoles.includes(role))
// console.log(canAccess);

// Array.from()

const array= Array.from([2,4,6],(value,i)=>value -1)
console.log(array);

const range = (start, stop, step) =>
  Array.from(
    { length: Math.ceil((stop - start) / step) },
    (_, i) => start + i * step
  );

// console.log(range(0, 11, 2));

const numbe = [4, 5, 7, 1, 2, 66,15];
let sum=0;
for(const num of numbe){
sum=sum + num
}
console.log(sum);