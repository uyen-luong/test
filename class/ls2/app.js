let a= "hello";

console.log(typeof(a))
var b= 20;
const c= 100;


let str1= "hello";
let str2= "world";
let uppercase = str1.toUpperCase(); //toLowerCase
console.log(uppercase);
console.log(str1 + str2)
console.log(str1.length)


let data= "apple,bannana,orange"
let substring = data.split(",")
console.log(substring)


let text = "    hello   "
let trimmedtext = text.trim()
console.log(trimmedtext)


let result = 0/0;
console.log(result)
console.log(typeof(result))

console.log(5%2)


let d = 20;
d+=20 // d= d+20
console.log(d)


let x= 10
let y = 5
console.log(x > y)
console.log(x == y) // so sanh bang
console.log(x != y) //so sanh khac

console.log(1==true)
console.log(1===true)
console.log(1<2 && 5==6)
console.log(1<2 || 5==6)



function tinhdientich(width, height) {
    return width * height;
}

let area1 = tinhdientich(5, 10);
console.log("dien tich hinh chu nhat 1: ", area1);

let area2 = tinhdientich(7, 3);
console.log("dien tich hinh chu nhat 2: ", area2);

function sayHello(){
    console.log("hello world");
}

sayHello();


let users = [
    { id: 1, name: "a" },
    { id: 2, name: "b" },
    { id: 3, name: "c" }
];


for (let i = 0; i <users.length; i++){
    let user = users[i];
    if (user.id == 2) {
        user.name = newName
    }
}



users.forEach(user => {
    if (user.id == 2) {
        user.name = newName
    }
});

