console.log("double");
let d=5n;
console.log(typeof(d));

let num= 35;
if(num>77)
    console.log("first class");
else if(num>57)
    console.log("second class")
else if(num<=35)
    console.log("fail");
else
    console.log("fail");

//nested if
// let marks=86;

// if(att>75)
//     if(marks>75)
//         console.log("pass");
//     else
//         console.log("fail");

// else
//   console.log("fail");


let day=3;
switch(day){
case 1:
    console.log("sunday");
    break;
case 2:
    console.log("tuesday");
    break;
case 3:
    console.log("wednesday");
    break;
case 4:
    console.log("thursday");
    break;
case 5:
    console.log("friday");
    break;
case 6:
    console.log("saturday");
    break;
case 7:
    console.log("sunday");
    break;
default:
    console.log("invalid");
}

let arr=["srabani","apple","suhani","mango","vaibhavi"];
arr.push("kiwi");
console.log(arr);
arr.pop();
console.log(arr);
arr.unshift("berries");
console.log(arr);
arr.shift();
console.log(arr);

let arr1=[1,2,3,4,5];
let arr2 =[6,7,8];
let c= arr1.concat(arr2);
console.log(c);

let message ="hello world";
console.log(message.toLowerCase());
console.log(message.toUpperCase());



// let num1=number(prompt("enter first number"));
// let num2=number(prompt("enter second number"));

let username = prompt("enter your name");
console.log("hello",username);

let a = Number(prompt("enter first digit"));
let b = Number(prompt("enter second digit"));
let sum= a+b;
console.log(sum);

function add(a,b){
    console.log(a+b);
}
add(10,20);

// function multiply(a,b){
//     return a*b;
// }
// let result=multiply(5*4);
// console.log(result);

















