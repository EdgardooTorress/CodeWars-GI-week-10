/* This kata is about multiplying a given number by eight if 
it is an even number and by nine otherwise.  Level: 8
*/
function simpleMultiplication(number) {
  return number % 2 === 0 ? number * 8 : number * 9;
}
console.log(simpleMultiplication(10));

/// Another way to do it 
function simpleMultiplication1(num){
    if (num % 2 === 0){
       return num * 8;
    }else {
        return num * 9;
    }
} 
console.log(simpleMultiplication1(9))

// aplaying same logic in  arr
let arr = [ 10 , 9 , 8 , 12 , 3];

for(let i = 0; i < arr.length ; i++){
    if (arr[i] % 2 === 0){
        console.log(`${arr[i] * 8} this is even`)
    } else {
        console.log(`${arr[i] * 9} this is not even`)
    }
}

////////////////////////////////////////////////////////////////
/*  #2 level:8
When it's spring Japanese cherries blossom, it's called "sakura" and it's admired a lot.
 The petals start to fall in late April.
Suppose that the falling speed of a petal is 5 centimeters per second (5 cm/s),
 and it takes 80 seconds for the petal to reach the ground from a certain branch.
Write a function that receives the speed (in cm/s) of a petal as input, 
and returns the time it takes for that petal to reach the ground from the same branch.

Notes:
The movement of the petal is quite complicated, so in this case we can see 
the velocity as a constant during its falling.
Pay attention to the data types.
If the initial velocity is non-positive, the return value should be 0
*/

function sakuraFall(v) {
let branchHeight = 5 * 80;
if(v <= 0 ) return 0;
    return `it will take ${branchHeight / v} seconds to reach the floor.`
}

console.log(sakuraFall(10))
console.log(sakuraFall(-1))

/* it challenged me a because i had to wonder what was the height when i figured that out
i could make the function */ 