//* Grouping and Aggregating Data

// Scenario: Count every survey and group by response

//? input
const surveyResponses = [
  "A",
  "C",
  "B",
  "A",
  "B",
  "B",
  "C",
  "A",
  "B",
  "D",
  "A",
  "C",
  "B",
  "A",
];

//TODO initiate empty object
//TODO Check if the response already exist or not
//TODO If it exists then increment the count
//TODO If not then initialize it with 1

const count= surveyResponses.reduce((latter, digit)=>{
  if(latter[digit]){
    latter[digit]=latter[digit] + 1
  }
  else{
    latter[digit]=1
  }
  return latter
},{})
console.log(count);


//? Output
// { A: 5, C: 3, B: 5, D: 1 }