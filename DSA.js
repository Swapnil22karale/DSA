let cl = console.log

// Find Duplicate no
var array = [1, 4, 8, 2, 4, 1, 6, 2, 9, 7];

function Duplicates(arr){
    return arr.filter((currentValue,currentIndex)=>
            arr.indexOf(currentValue) !== currentIndex)
}

console.log(Duplicates(array));  /// 4,2,1

 ///  RemoveDuplicate no 

function RemoveDuplicate(arr){
    return arr.filter((currentValue,currentIndex)=>
            arr.indexOf(currentValue)=== currentIndex)
}

console.log(RemoveDuplicate(array));      /// [1,4,8,2,6,7,9]



/////////// Find Vovels from string 
function findVowels(str){
    str = str.toLowerCase()
    let vowels = ["a","e","i","o","u"]
    let vowelsArr = []

    for(let i = 0; i < str.length; i++){
        if(vowels.includes(str[i])){
            vowelsArr.push(str[i])
        }
    }
    console.log(vowelsArr);
    return vowelsArr
}
findVowels('krutikaBhalekar')   //// [u,i,a,e,a]
findVowels('swapnil')   /// [a,i]

///////// Reverse string 

function ReverseStr(str){
    return str.split("").reverse().join(" ")
}

console.log(ReverseStr("Shekhar"));


//////// First letter Capital in string

// function firstLetterCapital(str){
//     let splitStr = str.split(" ")
//     let newArr = splitStr.map((value)=>{
//         return value.chartAt(0).toUpperCase() + value.slice(1)
//     })
//     return newArr.join(" ")
// }
// console.log(firstLetterCapital("swapnil karale"));


//////////// Moves Zero to the end 

function MoveZeroEnd(str){
    let filterArr = str.filter((num)=>{
        return num !== 0 
        
    });
    let zeroArr = str.filter((num)=>{
        return num === 0
    })
    
    return filterArr.concat(zeroArr)
}

console.log(MoveZeroEnd([false,1,3,4,6,0,3,5,0,"a"]));


/////// Find Largest No 

let largeNo = [12,20,30,40,50,60,70,80]

function largestNum(num){
    return Math.max(...num)
}
console.log(largestNum(largeNo));


////// Find Factorial

function findFactorial(num){
    if(num === 1){
        return 1
    }else{
        return num * findFactorial(num -1)
    }
}
console.log(findFactorial(4));


////.. Print ODD Number

let ages = [1,2,3,4,5,6,7,8,9,0,45,49,77,88,]

let oddAges = ages.filter(age => age % 2 != 0 )
cl(oddAges)


////////// Convert array into string 

let info = ["I","LOVE","JS"]
let str = info.join(" ")
cl(str)

//////////  print 1 to 10 randomely

function print1to10Randomely(){
    return Math.ceil(Math.random() * 10)
}
cl(print1to10Randomely())
cl(print1to10Randomely())
cl(print1to10Randomely());

///////// print 0 to 10 randomly

function print0to10(){
    return Math.floor(Math.random() * 11)
}
cl(print0to10)
cl(print0to10)
cl(print0to10)

//// print 5 to 20 randemly

function printRandmly(min,max){
    return min + (Math.floor(Math.random() * (max - min + 1)))
}
cl(printRandmly(5,20))
cl(printRandmly(5,20))


//// find out Prime no 

function isPrime(num){
    for(let i = 2; i<num; i++){
        if(num % i === 0){
            cl(`The given no ${num} is not a prime no`)
            return
        }
    }
    cl(`The given no ${num} is prime no `)
}
isPrime(9)


////// FizzBuzz

// for(var i = 1; i<= 15; i++){
//     if(i % 3 === 0 && i % 5 === 0){
//         cl('FizzBuzz')
//     }else if(i % 3 === 0){
//         cl('Buzz')
//     }else if(i % 5 === 0){
//         cl('Fizz')
//     }else{
//         cl(i)
//     }
// }


function FizzBuzz(min,max){
    if(max<min){
        alert('please Enter valid range')
        return
    }
    for(let i = min;i<=max;i++){
        if(i % 3 === 0 && i % 5 ===0){
            cl('fizzbuzz')
        }else if(i % 3 ===0){
            cl('fizz')
        }else if(i % 5 ===0){
            cl('buzz')
        }else{
            cl(i)
        }
    }
}
FizzBuzz(1,15)

//// 
let skill = ["HTML","CSS","JS","ANGULAR","SASS","RXjS"]

let ski = skill.slice(4,5)
cl(ski)

let ski1 = skill.pop()
cl(ski1)

let ski2 = skill.push("NGRX")
cl(skill)


/// replace
let string = "I love React, react is devloped by google, React is js framwork"

let repl = string.replace(/react/gi, "Angular")
cl(repl)

let hobbi = "Cricket,Tennis ,football,badminten"

hobbi.split(', ')
cl(hobbi)

///splice

skill = ["HTML","CSS","JS","ANGULAR","SASS","RXjS"]

let s1 = skill.splice(1,4 ,"ABOBE","NGRX")
cl(s1)
cl(skill)