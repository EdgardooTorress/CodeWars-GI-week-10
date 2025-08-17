/* #1 You are given two sorted arrays that contain only integers. 
These arrays may be sorted in either ascending or descending order. 
Your task is to merge them into a single array, ensuring that:
The resulting array is sorted in ascending order.
Any duplicate values are removed, so each integer appears only once.
If both input arrays are empty, return an empty array.
No input validation is needed, as both arrays are guaranteed to contain zero or
 more integers. level 8 */



 function mergeArrays(arr1, arr2){
    let merged = arr1.concat(arr2);
    console.log(merged);
    let sorted = merged.sort((a,b) => a - b)
    console.log(sorted)
    let unique = [... new Set(merged)]
    console.log(unique)
    return unique

 }

mergeArrays([1, 2, 3, 4, 5], [6, 7, 8, 9, 10]);
mergeArrays([1, 3, 5, 7, 9], [10, 8, 6, 4, 2])
mergeArrays([1, 3, 5, 7, 9, 11, 12], [1, 2, 3, 4, 5, 10, 12])

// comment: it was challelling, first i had to figuere out how to combine arrays
// second i have to understand how sort method works and using its call back to return ascending (Youtube Brocode)
// New Set() will delete duplicates but will return as set object not an array
// the spread operator is used to take out from the set and return it as erray.


/*Write a function that checks if a given string (case insensitive) is a palindrome.
A palindrome is a word, number, phrase, or other sequence of symbols that reads 
the same backwards as forwards, such as madam or racecar. level 8*/

function isPalindrome(x) {
  x = x.toLowerCase();
  let reversed = x.split('').reverse().join('');
  
  return  x === reversed;
}

console.log(isPalindrome(''))


//Comment:
// First i had to get our propertio lower case using the toLowerCase
// we create a variable that will be that will hold our parameter, we split the our 
// parameter to make it an array so we can be able to use the reverse
// and then we use joing to make it back an array and return is x is equally stric
