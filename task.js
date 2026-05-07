 //1.What is the output?
var a = 10;
a = 15;
console.log(a);
  //output=15
// 2.What happens here?

let b = 20;
//let b = 30; //let cannot be redeclared in the same scope
//output=SyntaxError: Identifier 'b' has already been declared 

// 3.What is the output?
const c = 50;
console.log(c);
//output=50

// 4.Identify error:
const x = 10;
//x = 20; //const cannot be reassigned
//output=TypeError: Assignment to constant variable.

//5.Output?
var p = 5;
var p = 10;
console.log(p);
//output=10

//6.Output?
let q = 25;
q = q + 10;
console.log(q);
//output=35

//7.Output?
const r = 7;
console.log(r + 3);
//output=10

//8.Fill correct keyword:
let a1 = 10;
//output=10

//9.What is the output?
let be = 20;
console.log(be);
//output=20

//10.What is the output?
const c1 = 30;
console.log(c);
//output=30

//11.What is the output?
let d = 40;
d = 50;
console.log(d);
//output=50

//12.What is the output?
const e = 60;
console.log(e);
//output=60

//13.Which method shows error?
console.error();
//14.What does this do?
//console.clear(); // Clears the console sreen
// Section 3: Data Types

//15.Output?
let a2 = "hello";
console.log(typeof a2);
//output="string"
 
//16.Output?
let bm = 100;
console.log(typeof bm);
//output=number

//17.Output?
let c2 = false;
console.log(typeof c2);
//output=boolean

//18.Output?
let d1;
console.log(d1);
//output=undefined

//19.What is type of null?
console.log(typeof null);
//output=object

//20.Convert string to number:
console.log(Number("25"));
//output=25

//  Section 4: Arrays 
//21.Create array of 3 fruits
//Output?
let arr1 = ["apple","banana","cherry"];
console.log(arr1[1]);
//output="banana"

//22.Output?
let arrr = ["x","y","z"];
console.log(arrr[arrr.length-1]);
//output="z"

//How to get first element?
arrr[0];

//23.Output?
let ar = ["apple","banana"];
console.log(ar[0]);
//output="apple"

//24.add new  element to array.
let ar2 = ["apple","banana"];
ar2.push("orange");
console.log(ar2);
//output=["apple","banana","orange"]

//  Section 5: Objects (25–28)
//25.Create object with name & age.
//Output?
let obj1 = {
    name:"manu", 
    age:25};
console.log(obj1.name);
//output="manu"

//26.output
let obj2 = {
    name:"keerthi"};
console.log(obj2.age);
//output=undefined 

//27.Output
let obj3 = {
  fruits: ["apple","banana"]
};
console.log(obj3.fruits[1]);
//output="banana"

//28.How to access last element inside object array?
console.log(obj3.fruits[obj3.fruits.length - 1]);
//output="banana"

//  Section 6: Arithmetic Operators 

//29.Output
console.log(5 + 3);
//output=8

//30.Output?
console.log(10 % 3);
//output=1

//31.Output
console.log(2 ** 3);
//output=8

//32.Output
console.log(10 / 2);
//output=5

//  Section 7: Increment / Decrement 
//33.Output
let a3 = 5;
a3++;
console.log(a3);
//output=6

//34.Output
let b2 = 5;
let c4 = b2++;
console.log(b2, c4);
//output=6, 5            *

//35.Output
let x1 = 5;
let y1 = ++x1;
console.log(x1, y1);
//output=6, 6            *

//36.Output
let m = 3;
let n = m--;
console.log(m, n);
//output=2, 3

// Section 8: Comparison & Logical
//37.Output
console.log(5 == "5");
//output=true

//38.Output?
console.log(5 === "5");
//output=false

//39.Output
console.log(true && false || true);
//output=true   

 //Section 9: Ternary 
//40.Output
5 > 3 ? console.log("Yes") : console.log("No");
//output="Yes"
