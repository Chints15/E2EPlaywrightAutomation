let message2 : string = "Hello";
message2="bye";

let age2:number=20;
let isActive1 : boolean = false;
let tst1 : number[] = [1,3,5];
let data1:any="any value";
data1=42;
console.log(age2);
console.log(data1);

function add(a:number,b:number):number
{
    return a+b;
}

add(3,4);

//let user = {name: "Bob", age:34};
let user: {name: string, age:number} = {name: "Bob", age:34};