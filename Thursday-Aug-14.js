/* Welcome. In this kata, you are asked to square every digit of a number and 
concatenate them.
For example, if we run 9119 through the function, 811181 will come out, 
because 92 is 81 and 12 is 1. (81-1-1-81)
Example #2: An input of 765 will/should return 493625 because 
72 is 49, 62 is 36, and 52 is 25. (49-36-25)
Note: The function accepts an integer and returns an integer. level 7 */

function squareDigits(num){
  let digits= num.toString().split('');
  let squared = digits.map( x => x **2);
    return  parseInt(squared.join(''));
  }
  console.log(squareDigits(9119));
  console.log(squareDigits(765));



  // Comment:
 /* it was challenging it took a few minutes to figure out
first i need it to split the numbers since split method is for string i converted
the numbers to string then splitted into an array. 
created a variable to check the square of each number i looked up for the map method
to transform my array. I used parseInt to make it numbers and i combined them. */

/* In this simple assignment you are given a number and have to make it negative.
 But maybe the number is already negative?
 EX:
makeNegative(1);    // return -1
makeNegative(-5);   // return -5
makeNegative(0);    // return 0
makeNegative(0.12); // return -0.12
Notes:
The number can be negative already, in which case no change is required.
Zero (0) is not checked for any specific sign. Negative zeros make no mathematical sense. */

function makeNegative(num) {
  // Code?
  if(num < 0){
   return num * 1
  }else if(num > 0) {
    return num * -1 
  } else  return 0
}

/* it took me few minutes but i need to return the  number negative and if it was negative
leave it negative, so any positve number multiply by a negtive number becomes negative
and any negative number mulibly by positive stays negative, and my else will return 0.
and did not need to look for any method, pretty much was based on conditions. */
