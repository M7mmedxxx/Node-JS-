//Q.1
// let str = "123";
// let num = Number(str);
// let result = num + 7;
// console.log(result);
// -----------------------------------
//Q.2
// let x = 0;
// if (!x) {
//     console.log("invaild");
// }
//-----------------------------------
//Q.3
// for (let x =1 ; x <= 10; x++) {
//     if (x % 2 ==! 0) { 
//         console.log(x);
//     }
// }
//-----------------------------------
//Q.4
// let x = [1,2,3,4,5];
// let EVX =  x.filter(function (f) {
//     return f %2 == 0;
// });
// console.log(EVX);
//-----------------------------------
//Q.5
// let x = [1,2,3];
// let y = [4,5,6];
// let z = [...x,...y];
// console.log(z);
//------------------------------------
//Q.6
// let day = 2;
// switch (day) {
//     case 1 : res= "Sunday";  break;
//     case 2 : res= "Monday";  break;
//     case 3 : res= "Tuesday";  break;
//     case 4 : res= "Wednesday";  break;
//     case 5 : res= "Thursday";  break;
//     case 6 : res= "friday";  break;
//     case 1 : res= "saturday";  break;
// }
// console.log(res);
//-----------------------------------
//Q.7
// let words = ["a", "ab", "abc"];
// let len = words.map(function (w) 
// {
//   return w.length;
// });
// console.log(len);
//------------------------------------
//Q.8
// function divisibility(n) {
//     if (n % 3 == 0 && n % 5 == 0) {
//         return "Divisible by both";
//     }
//     else{
// return "Not Divisible by both"
//     }
// }
// console.log(divisibility(15));
//-------------------------------------
//Q.9
// let square = (n) => n*n;
// console.log(square(5));
//---------------------------------------
//Q.10
// function anyone(person) {
//      let { name, age } = person;
//     return name + " is " + age + " years old";
// }
// const person = { name: "John", age: 25 };
// console.log (anyone(person))
//----------------------------------------
//Q.11
// function sum(...n) {
//     let total = 0; 
//     for (let i = 0; i < n.length ; i++) {
//         total += n[i]
    
//     }
//     return total;
// }
// console.log(sum(1,2,3));
//----------------------------------------
//Q.12
// function x() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {resolve("Success");}, 3000);});
// }
// async function run() {
//     let message = await x();
//     console.log(message); 
// }
// run();
//-------------------------------------
//Q.13
// function largest(arr) {
//   let max = arr[0];
//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > max) {
//       max = arr[i];
//     }
//   }
//   return max;
// }
// console.log(largest([1, 3, 7, 2, 4]));
//----------------------------------------
//Q.14
// function getKeys(obj) {
//     return Object.keys(obj);
// }
// const person = { name: "John", age: 30 };
// console.log(getKeys(person));
//---------------------------------------
//Q.15
// function splitWords(str) {
//     return str.split(" ");
// }
// const x = "The quick brown fox";
// console.log(splitWords(x));
//-------------------------------------
//Q.1
//for each بتشتغل علي array بس
//اما for of تشتغل علي اي حاجة تتكرر زي array or string
//-------------------------------------
//Q.2
//Hoisting
//  المتغيرات والدوال بتترفع لفوق قبل ما الكود يشتغل.
// Temporal Dead Zone
// الوقت اللي المتغير موجود فيه لكن مينفعش نستخدمه قبل ما نعمله تعريف  let أو const.
//-----------------------------------
//Q.3
//==
//بيقارن القيمة نفسها 
//===
//بيقارن القيمة و النوع
//-----------------------------------
//Q.4
//try هي الجزء اللي ممكن يحصل فيه error
// catch هي الجزء اللي بيتنفذ لما error يحصل
//------------------------------------
//Q.5
//conversion انا اللي بغير النوع 
//coercion الجافا هي اللي بتغير النوع لوحدها
