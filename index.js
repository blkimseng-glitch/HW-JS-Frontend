"use strict"
const nameOfFruit = "Apple";
console.log(nameOfFruit);



// use rule of declare with letter,
let apa = "jonh";
let _apa = "jin";
let $apa = "kaka";

// cannot start with number
// let 1a="aa"; // error 
let a1 = "aa";

// case-sensitive
let a = 10;
let A = 20;

// cannot using keyword AS variable
// let new =" error! please don't use as varible";
let myNew = "It's correctly";

// meaning variable add case-sensitive style(camelCase)
let translateEnToKh = "eat = nham"


let values = 50;
console.log("The type of values is: ", typeof (values));
let values1 = 'name';
console.log("The type of values is: ", typeof (values1));
let values2 = false;
console.log("The type of values is: ", typeof (values2));

// basic dataTYPE
// 1,string
let mm = 'i love you';
let mm1 = "Fullstack developer";
let mm2 = `i love ${mm1}`;

console.log(mm);
console.log(mm1);
console.log(mm2);


// 2.number
let num = 2;
let num1 = 2.3;
let num2 = 2e5;

// +Infinity, -Infinity , NaN(Not A nmber)

let rs = num / 3;
let rs2 = -num / 3;
let rs1 = "a" / 3;


console.log(`
    num: ${num} 
    num: ${num1}
    num: ${num2}
    __________________
    rs: ${rs}
    rs: ${rs1}
    rs: ${rs2}
    `)


console.log(`
    num: ${num} 
    num: ${num1}
    num: ${num2}
    __________________
    rs: ${rs.toFixed(2)}
    rs: ${rs1}
    rs: ${Math.round(rs2)}
    `)


