// Part 1: Refactoring Old Code
let data = "ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26";
let row =["","","",""];
let currentCell = 1;
let i = 0;

while (i < data.length) {
  let char = data[i];

  if (char === ',') {
    currentCell++; // Move to next cell
  } 
  
  else if (char === '\n') {
    // End of row: print and reset everything
    console.log(row);
    row =["","","",""];
    currentCell = 1;
  } 
  
  else {
    // Add character to the correct cell
    row[currentCell- 1]+=char
  }

  i++;
}
 console.log(row);//After loop ends, print last row (in case it didn't end with \n)


//  Part 2: Expanding Functionality

let data2 = "ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26";
let currentCell2=1
let row2 =Array(currentCell2).fill("");
let rows2=[];
let i2 = 0;


while (i2 < data2.length) {
  let char = data2[i2];

  if (char === ',') {
    currentCell2++; // Move to next cell
    row2.push("");// Create a new space in the array
  } 
  
  else if (char === '\n') {
    rows2.push(row2);// push the items in 'row' into an item of the new array 'rows'
    currentCell2 = 1;// reseting the currentcell counter after each item
    row2 = Array(currentCell2).fill("");//Initializing row to be an array of one item filled with nothing
  } 
  
  else if(i2 == data2.length-1){//Takes care of the last row
    row2[currentCell2- 1]+=char// Ensures the last items is included in the array
    rows2.push(row2);//push the items in 'row' into an item of the new array 'rows'
  }
  
  else {
    row2[currentCell2- 1]+=char  // Add character to the correct cell
    
  }

  i2++;
}
console.log(rows2);//After loop ends, print 'rows'



// Part 3: Transforming Data
let data3 = "ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26";
let currentCell3=1
let row3 =Array(currentCell3).fill("");
let rows3=[];
let i3 = 0;


while (i3 < data3.length) {
  let char = data3[i3];

  if (char === ',') {
    currentCell3++; // Move to next cell
    row3.push("");// Create a new space in the array
  } 
  
  else if (char === '\n') {
    rows3.push(row3);// push the items in 'row' into an item of the new array 'rows'
    currentCell3 = 1;// reseting the currentcell counter after each item
    row3 = Array(currentCell3).fill("");//Initializing row to be an array of one item filled with nothing
  } 
  
  else if(i3 == data3.length-1){//Takes care of the last row
    row3[currentCell3- 1]+=char// Ensures the last items is included in the array
    rows3.push(row3);//push the items in 'row' into an item of the new array 'rows'
  }
  
  else {
    row3[currentCell3- 1]+=char  // Add character to the correct cell
    
  }

  i3++;
}
console.log(rows3);//After loop ends, print 'rows'

header=rows3.splice(0,1).flat();// removes the headers/keys row from 'rows' from here henceforth
const result = rows3.map(person => {
  const obj = {}; 

  header.forEach((key, index) => {
    obj[key.toLowerCase()] = person[index]; // Match each header to the right value
  });

  return obj;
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

result.forEach((person) =>{//obtains the total age of the group
  totalage += Number(person.age);
})

Average_age = totalage/result.length;// finds the average using the value from the for each loop and row length
console.log(Average_age);

// Part 5: Full Circle
let original = result.map(obj => Object.values(obj));//converts back to array of arrays

const firstrow = Object.keys(result[0]);//Retrieves the keys and stores them in an array

original.splice(0,0,firstrow);// merges the two arrays

const csv = original.map(row => row.join(',')).join('\n');// changes the array of arrays to an anrray of strings the joins the new array with '/n' so it's not jumbled up together

console.log(csv);




