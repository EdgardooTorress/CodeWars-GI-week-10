/*Given a random non-negative number, you have to return the digits 
of this number within an array in reverse order. level 8 */ 


function digitize(n) {
  //code here
  return String(n).split('').reverse().map(Number)
}
console.log(digitize(12345))

//Comment: it took me some time to figure out to string the number, to be able to use split 
// 

/* Your goal is to write a function that removes the first and last characters of a string.
 You're given one parameter, the original string.
Important: Your function should handle strings of any length ≥ 2 characters.
 For strings with exactly 2 characters, return an empty string.  level 8
 */
function removeChar(str){
  if (str.length === 2){
    return "";
  }else { 
   return str.slice(1,-1)}}

console.log(removeChar('eloquent'))
console.log(removeChar('country'))
console.log(removeChar('person'))
console.log(removeChar('ab'))
console.log(removeChar('xyz' ))


// comment i was getting issue because my if statment i did "str === 2" and it was not
// working because i was comparing string to number 2. 
// and the slice i was putting .slice(0,-1) but i was not skipping the first, so i changed
// to 1,-1 and it worked!



