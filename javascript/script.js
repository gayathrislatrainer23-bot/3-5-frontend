// Data type
//  premitive datatype

// number -->
// string  ---> 'gayathri '
// boolean
//  null ---> 
// let name = ''
// let y = null  
// // ---> explicit

let x ;
console.log(x)
//  --> implicit 

//  non premitive datatype
// array --> collection of data in single variable
// object --> key value pair
//   functions

let age = 23
let name = 'Arun'
let isStudent = true;
x= null
let y;  // undefined
console.log(y,'Y')
console.log(x,'x')
console.log('age:', age)
console.log('name:', name)
console.log('isStudent:',isStudent)

// non-premitive datatype

// object
const  person = {
    name : 'Arun',
    age :  34
}

// array

let num = [34,67,78,]
let arr = ['Anu',23,true]

console.log( 'age type:',typeof(age))
console.log( 'name type:',typeof(name))
console.log( 'isStudent type:',typeof(isStudent))
console.log( 'person type:',typeof(person))
console.log( 'arr type:',typeof(arr))

console.log(5+3)
console.log(5-3)
console.log(5*3)
console.log(5/3)
console.log('modulus',50%5)
console.log('modulus',2%2)
console.log('modulus',5%3)
console.log('modulus',15%3)

// comparison
 let  num1  = 6
 let  num2   = 6 

  
  console.log('num2',num2)
  console.log(num1 == num2)
  console.log(num1 != num2)

  let a = 4
  let b= '4'
//   console.log(a+b)
   console.log(a == b)
   console.log(a === b)

//    console.log(45 !== 45)
   console.log(45 !== '45')
   console.log(45 === 45)
   console.log(450 > 45)
   console.log(40 < 45)
   console.log(40 <= 40)
   console.log(40 >= 45)

// logical operators
console.log('1.',(10 + 5 > 12) && (8 % 2 === 0));  
// true
// not
console.log(!true)
console.log(!false)
// 2
console.log((20 - 10 == "10") || (5 * 2 < 5));
// 3
console.log(!((30 / 3) >= 15));

// 4
console.log((12 % 5 !== 2) && (8 + 2 === 10));

// 5
console.log((50 - 20 <= 25) || !(6 > 3));

// 6
console.log((7 * 5 === 35) && !(15 % 4 == 3));

// 7
console.log((100 / 4 >= 25) || (9 !== "9"));

// 8
console.log((18 + 2 === 20) && (15 - 5 > 12) || (8 % 3 == 2));

// 9
console.log(!((40 / 5) < 10) && (12 * 2 === 24));

// 10
console.log((25 % 4 == 1) && (30 / 2 === 15) && !(5 < 3));

// Assignment

// condition statement

let age1 = 1
if(age1>=18){
   console.log('you are eligible for vote')
}

if(age1 >= 18){
   console.log('you are eligible for vote')
}else{
      console.log('you are not eligible for vote')
}

//  check the number +ve or negative
let number = 61
    if(number >=0){
      console.log('it is +ve number')
    }else{
         console.log('it is -ve number')
    }

//  check the number even or odd

if(number%2 === 0){
       console.log('it is an even number')
}else{
    console.log('it is an odd number')
}
// assignment operator

let i= 10
console.log(i)
i +=10            //i+10
console.log(i)
i -=5
console.log(i)
i *=10
console.log(i)
i /=5
console.log(i)

//   1. your number is less than 10

let color = 'orange'

if(color === 'red'){
   console.log('stop')
}else if(color === 'yellow'){
      console.log('Ready')

}else if(color === 'green'){
    console.log('go')
}else{
   console.log('invalid color')
}
