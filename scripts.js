// let Movies=['interstellar','rush hour','endgame']

// console.log(Movies)


// const names = ["John", "Abagail", "Jerome", "", "Cynthia"];
// const greetings = [];

// for (let i = 0; i < names.length; i++) {
// 	greetings[i] = "Hello, " + names[i] + "!";
// 	console.log(greetings[i]);
// }

// let movies = ['Shrek', 'Caddyshack', 'Batman', 'Interstellar', 'Scarface', 'Spaceballs', 'Alien', 'The Count of Monte Cristo'];

// movies.forEach((movie, i) => {
// 	console.log(i + ') ' + movie);
// })


//     if(row[currentCell] ===""){
//       removedMovies = movies.splice(0, 3);
//       let drow = row.pop();
//       console.log('There were drow.length unecessary commas')
//     }


let movies = ['Shrek', 'Caddyshack', 'Batman', 'Interstellar', 'Scarface', 'Spaceballs', 'Alien', 'The Count of Monte Cristo'];

movies.forEach((movie, i) => {
	console.log(i + ') ' + movie);
});


    // let myArray = [{name: "Alice", age: 30}, {name: "Bob", age: 25}];
    // let firstObject = myArray[0]; // Accesses the first object
    // console.log(firstObject)

    let firstObject = {name: "Alice", age: 30};
    let nameValue = firstObject.name; // Accesses the 'name' attribute
    console.log(nameValue)