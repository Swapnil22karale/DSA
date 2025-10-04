var cl = console.log;
// Convert Array into string

let skill = ["I", "Love", "Angular"]

let str = skill.join(' ')
cl(str)

/// reverse string 

let ski = "I love javascript"
function revStr(str){
    return str.split('').reverse().join('')
}
cl(revStr(ski))


//// print 1 to 10

function print1to10(){
    return Math.ceil(Math.random() * 10)
}

cl(print1to10())


/////print no randomely 7 to 18

function printNoRandomly(min,max){
    return min + (Math.floor(Math.random()* (max-min + 1)))
}
cl(printNoRandomly(10,20))

let ages = [2,4,6,7,3,5,8,9,23,44,67]

let doubleAges = ages.map(age => age *2)
cl(doubleAges)

let EvenNo = ages.filter(age=> age % 2 !== 0)
cl(EvenNo)

/// Prime No 

function isPrime(num){
    for(var i = 2; i < num; i++){
        if(num % i === 0){
            cl(`The given number ${num} is not a prime No`)
            return
        }
    }
    cl(`The Given number ${num} is prime no`)
}

isPrime(5)


//// largest no 

let numbers = [100,200,300,500,600,800]

function largeNo(arr){
    return Math.max(...arr)
}
cl(largeNo(numbers))

//// find factorial

function findFact(num){
    if(num === 1){
        return 1
    }else{
        return num * findFact(num - 1)
    }
}
cl(findFact(5))


///// Reverse string without using any method

let string = "I Love Javascript"

let revStrr = ""

for(var i = string.length - 1; i > 0; i--){
    revStrr += string[i]
}

cl(revStrr)


//// Remove Duplicate

let Num = [2,3,4,5,7,3,5,9,8,6,4,3,5]

function removeDuplicate(arr){
    return arr.filter((currentValue,currentIndex)=>
            arr.indexOf(currentValue) !== currentIndex
    )
}
cl(removeDuplicate(Num))

//// find Vowels 

function findVowels(str){
    str = str.toLowerCase()
    let vowels = ["a","e","i","o","u"]
    let vowelsArr = []

    for(var i = 0; i < str.length; i++){
        if(vowels.includes(str[i])){
            vowelsArr.push(str[i])
        }
    }
    cl(vowelsArr)
    return vowelsArr
}
findVowels('Swapnil')

function finddVowels(str){
    str = str.toLowerCase()
    let vowels = ["a","e","i","o","u"]
    let vowelsArr = []

    for(var i = 0; i < str.length; i++){
        if(vowels.includes(str[i])){
            vowelsArr.push(str[i])
        }
    }
    cl(vowelsArr)
    return vowelsArr
}

findVowels("Krutika")

//// FizzBuzz


function FizzBuzz(min,max){
    for(var i = min; i <= max; i++){
        if(i % 5 === 0 && i % 3 === 0){
            cl('FizzBuzz')
        }else if(i % 5 === 0){
            cl('Buzz')
        }else if(i % 3 === 0){
            cl('fizz')
        }else{
            cl(i)
        }
    }
}
FizzBuzz(1,15)


///// Promise Syntax

let promise = new Promise((resolve,reject)=>{
    let error = Math.random() >= 0 ? false : true
    if(!error){
        resolve("Login Successfully")
    }else{
        reject("Somthing went wrong")
    }
})

promise
    .then((res)=>{
        cl(res)
    })
    .catch((err)=>{
        cl(err)
    })