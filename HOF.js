let cl = console.log

var ages = [23,43,56,8,9,68,35,27,89,99,86]

for(let i = 0; i < ages.length; i++){
    cl(ages[i])
}

let doubleAges = []

///forEach

ages.forEach(function(age){
    doubleAges.push(age * 2) 
})
cl(doubleAges)

///arrow function

ages.forEach(age=> doubleAges.push(age *2))
cl(doubleAges)