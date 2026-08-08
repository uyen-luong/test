
sum=0
for (let i =1; i<=5; i++) {
    sum+=i
}

console.log(sum)

dshs=["an", "binh","nguyen"]

for (let i=0; i<dshs.length;i++){
        console.log(dshs[i])
}

dshs.push("nam","nguyenn")
console.log(dshs)

let arr = [1, 2, 3, 4];
arr.splice(0, 1, "phan tu moi",);
console.log(arr);

arr[1] = "gia tri moi"
console.log(arr);

arr.splice(1,3);
console.log(arr)

const fruits = ['apple', 'bannana', 'orange', 'apple'];
console.log(fruits.indexOf('bannana'));
console.log(fruits.indexOf('apple'));
console.log(fruits.indexOf('grape'));

let person = {
    name: 'john',
    age: 30,
    job: 'developer',
}

console.log(person.name);
console.log(person['age']);
console.log(person.age);


for (let key in person){
        console.log(key)
}

person.gender = "female"; //person["gender"] = "female";
console.log(person)

delete person.age;
console.log(person);

let hocsinh = [
    {ten: 'an', tuoi: 15, lop: '10A1'},
    {ten: 'binh', tuoi: 16, lop: '11A2'},
    {ten: 'chau', tuoi: 15, lop: '10A1'},
];

console.log(hocsinh)


hocsinh.push({ten: 'dung', tuoi: 17, lop: '11A3'})
console.log(hocsinh)

hocsinh.splice(2,1)
console.log(hocsinh)


let access = document.getElementById('code1');
let code = access.innerHTML;
code = code + ' midnight';
alert(code);
access.innerHTML = code;
