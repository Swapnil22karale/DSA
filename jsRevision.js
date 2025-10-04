var cl = console.log;


// // // print 1 to 15
// for(var i = 1; i<=15; i++ ){
//     cl(i)
// }

// /// print 11 to 34
// for(var i = 11 ; i<=34; i++){
//     cl(i)
// }

var greet = "Hello"
var greet1 = greet + " world"
cl(greet1)

var info = document.getElementById("info")

var skill = ["HTML", "CSS","JS","ANGULAR"]


var result = "<ul class = 'list-group'>"

for(var i = 0; i < skill.length; i++){
    result = result + "<li class = 'list-group-item'>"+ skill[i]+"</li>"
}

result = result + "</ul>"

cl(result)

info.innerHTML = result

/////// logical operator 
//and or operator

// true && true == true