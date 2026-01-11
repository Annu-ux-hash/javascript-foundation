/*
data tyeps in javascript
1.Primitive = single value, immutable (cannot be changed directly).
--> String,Number,Boolean,null,undefined,Symbol,BigInt
2️.Non-Primitive (Reference) = multiple values, mutable (can be changed directly).
These store memory reference, not direct value.
--> Object,Array,Function(later)
*/
// declaring string:syntax-1
var name = "anand kumawat";
var age = 25;
console.log("My name is " + name + " and my age is " + age);

// declaring string:syntax-2
let city = 'Indore';
let Aqi = 150;
let percent = 75.5;
console.log(" i live in " + city + " and aqi is " + Aqi + " percent is " + percent);

// object : array 
let tyeps = ["string", "numbers", "bigint", "boolean", "null", "undefined","symbol"]
console.log(tyeps)
let Class ={
    "Roll NO. 1": "anand kumawat",
    "Roll NO. 2": "rahul kumawat",
    "Roll NO. 3": "ankit kumawat"
}
console.log(Class);
