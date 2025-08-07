Step by step on refactoring the code
change the cells to arrays
assign the values for array (Use for loop?)
change what happens to the array
print array

Step by step Expanding Functionality
create an array of rows
don't allow it to print after each line instead store it in the anew array
expand the if statement to account for the last line not ending with '/n'
modify the first if condition to create additional stpaces and fill it with "" to prevent result being undefined


step by step transforming data
separate the keys from the rows into a different arrays
assign the keys to the values using index number using a loop
NOTE: 
attempt this when I better undertand map()
also splice and slice work very similarly.
  slice just copies the items in the array.
  The first number is the index of the first diplayed item while the second number is the index after the last displayed index.

  For splice when only specifying parameters, the first number is the index where it starts and the second is how many elements inclusing that one will be removed permanently.

  reverse does not affect nested arrays.
      .reverse() only:
      Reverses the order of elements in an array (in-place).
      It does not swap rows with columns.

YOU CAN COMBINE METHODS!!!!!!!

you can just write array.method() and log it later no need to always assign it to a variable


part 4

Create a variable to store the total age 
Loop through the result array using forEach
In each loop, convert person.age to a number and add it to totalAge
After the loop, divide totalAge by result.length to get the average

for each doesn't need return 
      