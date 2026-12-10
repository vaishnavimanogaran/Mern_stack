// console.log("Hello World");
// var a;
// a =10;

// var a= "kayal";
// console.log(a);

// let b;
// b=20;
// console.log(b);

// const c = 30;
// console.log(c);


// var a=10;
// var b = "20";
// console.log(a!=b);

// var mark=10;
// var name = "kayal";
// var present = true;
// var bigInt = 12345678n;
// var sym = Symbol('h1');
// var a ;
// var b = null;

// console.log(typeof mark);
// console.log(typeof name);
// console.log(typeof present);
// console.log(typeof bigInt);
// console.log(typeof sym);
// console.log(typeof a);
// console.log(typeof b);

// var arr=[1,2,3,4];
// console.log(arr);
// console.log(typeof arr);

// var obj={
//     name:"kayal",
//     dept:"cse",
// };
// console.log(obj);



// var num=10;
// if(num%2==0)
// {
//     console.log(`${num} is even`);
// }
// else{
//     console.log("odd");
// }

// function add()
// {
//     console.log(10+20);

// }
// add();


// function add(a, b){
//  console.log(a+b);
// }
// add(10,20);

// var sub =()=>{
//     console.log(10-20);
// }
// sub();

// var add =(a,b)=>{
//     console.log(a+b);
// }
// add(20,30);

// var day =2;
// switch(day){
// case 1:{
//     console.log("Sunday");
//     break;
// }
// case 2:{
//     console.log("Monday");
//     break;
// }
// case 3:{
//     console.log("Tuesday");
//     break;
// }
// case 4:{
//     console.log("Wednesday");
//     break;
// }
// case 5:{
//     console.log("Thursday");
//     break;
// }
// case 6:{
//     console.log("Friday");
//     break;
// }
// case 7:{
//     console.log("Saturday");
//     break;
// }
// default:{
//     console.log("Invalid day");
// }
// }


// var arr=[1,2,3,4,5];
// var mult_two=arr.map((n)=>n*2);
// console.log(mult_two);
// var even =arr.filter((n)=>n%2==0);
// console.log(even);
// var sum=arr.reduce((total,n)=>total+n,0);
// console.log(sum);


// var evenNum =arr.filter((n)=>n%2==0).reduce((total,n)=>total+n,0);
// console.log(evenNum);

// var arr1=[1,2,3,4,5];
// var newarray = [6,7];
// var combinedArray = [...arr1, ...newarray];
// console.log(combinedArray);


// var arr = [
//     {
//         name:"kayal", dept:"cse"
//     }, 
// {
// name:"kumar", dept:"cse"
// }
// ];
// var newStud = [...arr, {name:"karthi", dept:"cse"}];
// console.log(newStud);


// var [m1,m2,m3,m4,m5] = [91,92,93,94,95];
// console.log(m1);
// console.log(m2);
// console.log(m3);
// console.log(m4);
// console.log(m5);

// var {name,email,mobile,mark,present} = {name:"kayal",
//      email:"kayal@example.com",
//       mobile:1234567890,
//        mark:90,
//         present:true
//     };
// console.log(name);
// console.log(email);
// console.log(mobile);
// console.log(mark);
// console.log(present);


// var arr = [1,2,3,4,5];
// for (let ind in arr){
//     console.log(ind);

// }
// console.log("**********");
// for(let val of arr){
//     console.log(val);
// }
// var obj={
//     name:"kayal",
//     email:"kayal@example.com",
// mark:100

// };
// for(let key in obj){
//     console.log(key+" : "+obj[key]);
// }


// const result = (message) => {
//     console.log(message);
// }
// const add = (a,b,callback) => {
// result("Addition is "+(a+b));
// }
// add(10,20,result);

const promise = new Promise((resolve,reject)=>{
    var success = true;
    if(success){
        return resolve("API Works");
    }
else
{
    return reject("FETCH Failed"); 
}
})
promise.then((message)=>console.log(message)).catch((err)=>console.log(err));


setTimeout(()=>{
    console.log("Hello");
},5000)
promise.then((message)=>console.log(message)).catch((err)=>console.log(err));

const getData=()=> {
    return fetch("https://jsonplaceholder.typicode.com/posts");
}
getData().then((response) => { response.json().then((data) => console.log(data)) }).catch((err) => console.log(err));



const getDataAsync = async () => {
    
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await response.json();
        console.log(data);
    } catch (err) {
        console.log(err);
    }
}

getDataAsync();
