// // Part 1: Refactoring Old Code
// let data = "ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26";

// let row =["","","",""];

// let currentCell = 1;
// let i = 0;

// while (i < data.length) {
//   let char = data[i];

//   if (char === ',') {
//     currentCell++; // Move to next cell
//   } else if (char === '\n') {
//     // End of row: print and reset everything
//     console.log(row);
//     row =["","","",""];
//     currentCell = 1;
//   } else {
//     // Add character to the correct cell
//     row[currentCell- 1]+=char
//   }

//   i++;
// }
//  console.log(row);//After loop ends, print last row (in case it didn't end with \n)


//  Part 2: Expanding Functionality

let data = "ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26";
let currentCell=1
let row =Array(currentCell).fill("");
let rows=[];
let i = 0;


while (i < data.length) {
  let char = data[i];

  if (char === ',') {
    currentCell++; // Move to next cell
    row.push("")// Create a new space in the array
  } else if (char === '\n') {
    rows.push(row);// push the first column into an item of the new array
    currentCell = 1;
    row = Array(currentCell).fill("");
  } else if(i == data.length-1){//Takes care of the last row
    row[currentCell- 1]+=char
    rows.push(row);
  }
    else {
    // Add character to the correct cell
    row[currentCell- 1]+=char  
    
  }

  i++;
}
console.log(rows);//After loop ends, print last row (in case it didn't end with \n)



// Part 3: Transforming Data
header=rows.splice(0,1).flat();// removes the headers/keys row from 'rows' from here henceforth
console.log(header);



// const result= rows.map((person) => person[0]);
// console.log(result)


// const obj = header.reduce((acc, header, index) => {
//   acc[header] = firstrow[index]; // Grab value from the array
//   return acc;
// }, {});

// console.log(obj)

const result = rows.map(person => {
  return header.reduce((acc, header, i) => {
    acc[header.toLowerCase()] = person[i];
    return acc;
  }, {});
});

console.log(result)


// Part 4: Sorting and Manipulating Data

// Remove the last element from the sorted array.
result.pop()
console.log(result)

// Insert object at index 1:
result.splice(1, 0, { id: "48", name: "Barry", occupation: "Runner", age: "25" });
console.log(result)

// Add object to the end of the array:
result.push({ id: "7", name: "Bilbo", occupation: "None", age: "111" })
console.log(result)

//Find average age
let totalage = 0

result.forEach((person) =>{
  totalage += Number(person.age);
})

Average_age = totalage/result.length;
console.log(Average_age)

// Part 5: Full Circle

