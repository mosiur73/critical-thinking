// Sort

const numbers = [40, 100, 1, 5, 25, 10];
const fruits = ["Banana", "apple", "Cherry", "date"];

const sortNumber= numbers.sort((a,b)=> b-a)
const sortFruits= fruits.sort((a,b)=>a.localeCompare(b))
// console.log(sortNumber);
// console.log(sortFruits);

const arr = [1, 2, 3, [4, 5, [6, 7, [8, 9, [10, 11]]]]];
const flarArr= arr.flat(Infinity)
// console.log(flarArr);

const tagsFromPosts = [
  ["javascript", "react", "css"],
  ["node", "express"],
  ["css", "html", "react"],
];


const filterTags= [...new Set(tagsFromPosts.flat())]
console.log(filterTags);