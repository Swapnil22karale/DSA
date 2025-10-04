let cl = console.log;

//Remove duplicate no 

let number = [1,2,3,4,5,3,2,1]

function removeDuplicate(arr){
    return arr.filter((currentValue,currentIndex)=>
         arr.indexOf(currentValue) === currentIndex)
}

cl(removeDuplicate(number))

//// Find Duplicate element

function findDuplicate(arr){
    return arr.filter((currentValue,currentIndex)=>
        arr.indexOf(currentValue) !== currentIndex)
}
cl(findDuplicate(number))

//// find Vowels
function findVowels(str){
    str = str.toLowerCase()
    let vowels = ["a","i","o","u","e"]
    let vowelsArr = []

    for(var i = 0; i<str.length; i++){
        if(vowels.includes(str[i])){
            vowelsArr.push(str[i])
        }
    }
    cl(vowelsArr)
    return vowelsArr
}

findVowels("swaapnil")
findVowels("krutika")

///Reverse string
function revStr(arr){
    return arr.split("").reverse().join("")
}
cl(revStr("shekhar"))

///conver array into string

let skill = ["I","Love","JS"]
let info = skill.join(" ")
cl(info)

/// return 0 to 10


function print1to10Randomely(){
    return Math.ceil(Math.random() * 10)
}
cl(print1to10Randomely())
cl(print1to10Randomely())
cl(print1to10Randomely());

function print0to10(){
    return Math.floor(Math.random() * 11)
}
cl(print0to10())
cl(print0to10())
cl(print0to10())



/// add element in end of array 
let skills = ["HTML","JS","CSS","ANgular"]
skills.unshift("Photoshop")

cl(skills) /// [photoshop,html,js,css,angular]