/* In this little assignment you are given a string of space separated numbers, 
and have to return the highest and lowest number.
EX:
highAndLow("1 2 3 4 5"); // return "5 1"
highAndLow("1 2 -3 4 5"); // return "5 -3"
highAndLow("1 9 3 4 -5"); // return "9 -5"
Notes:
All numbers are valid Int32, no need to validate them.
There will always be at least one number in the input string.
Output string must be two numbers separated by a single space, 
and highest number is first. */


function highAndLow(numbers){
  // ...
  let arr = numbers.split(" ");
  console.log(arr)
  let numbs = arr.map(Number)
  console.log(numbs)
  let max = Math.max(...numbs)
  console.log(max)
  let min = Math.min(...numbs);
  console.log(min)
  return `${max} ${min}`
}

highAndLow("1 2 3 4 5");
highAndLow("1 2 -3 4 5");
highAndLow("1 9 3 4 -5");

//Comment: 
/* it was really challengin i was having some issues with map method, i thought i had to 
create a function but in this case i just needed to use Number because i wanted the array
containing numbers and another issues i had was with Math.max and min i was looking to get
the max and min number but it was returning NaN since it was and array, i had to use 
the spread opererator to take those numbers out and to use the method correctly. level 7 */


/* Problem #2 
Write a method that takes one argument as name and then greets that name, 
capitalized and ends with an exclamation point. level 7
Example:
"riley" --> "Hello Riley!"
"JACK"  --> "Hello Jack!"
*/


let greet = function(name) {
  let capLetter = name[0].toUpperCase();
  let rest = name.slice(1).toLowerCase();
  return `Hello ${capLetter}${rest}!`
};

console.log(greet("edgardo"))
console.log(greet("riley"))
console.log(greet("JACK"))

// comment:
/* It was more challeling than i thought, i was having the problem the upper case method
was putting everything in uppercase then i search how to upper case and it came with 
the index of the word and then i had to use slice method to start the rest with lower case */
