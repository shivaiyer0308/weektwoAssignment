
function arrayIntersection( arrayOne ,arrayTwo)
{
    let finalResult=[];

    for(let i=0;i<=arrayOne.length;i++)
    {
     
        if(arrayTwo.includes(arrayOne[i])){

            if (!finalResult.includes(arrayOne[i])){
                            
                finalResult.push(arrayOne[i]);


            }
        }

    } return finalResult;

    
}
// Example 1 : without common value 
let arrayOne = [1,2,3]
let arrayTwo = [4,5]

console.log(arrayIntersection(arrayOne, arrayTwo));

// Example 2 : with common value 

let arrayThree = ["shiva"]
let arrayFour = ["shiva",5]

console.log(arrayIntersection(arrayThree, arrayFour));

// Example 2 : with all common value (duplicate)

let commonOne = [1,2,3,4]
let commonTwo = [1,2,3,4]

console.log(arrayIntersection(commonOne, commonTwo));