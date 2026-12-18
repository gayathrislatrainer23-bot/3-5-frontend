<!-- SELECTORS -->
1. element selector
p, h1, h3

2. class selector


colors
1. named colors 

 hexadecimal -- 1 to 9 and 1 to f
 000000
 #000000  black
 #ffffff  white
 #ff0000 red
 #00ff00 green
 #0000ff blue
 #ffff00 yellow

 #667788  

 rgb  : 0 to 255
 color : rgb(0, 255, 26)
 color : hsl(0, 80%, 12%)


 <!-- 16/12/2026 -->
 1. internal script tag
 2. external script tag
 
 <!-- operators -->

 <!-- arithamatic operators -->
 +,-,* / % 
 comparison op

 <!-- let age = 23
 let age2 = 25

  -->
 let  num1  = 6
 let  num2   

  num1 == num2

     == --> check only the value
     === --> check the value and  data type


       let a =5
  let b = 5
  console.log(a == b)
== --> only checking value not checking datatype
=== -->  checking value and checking datatype
  console.log(a === b)
!= not erqual to, only checking value
!== not erqual to, checking value and checking datatype
> greater than
>=
<
<=

3. Logical   operators
and  && -->   s + s 
           T + T = T
           f + t = f
           t + f  = f
           f + f =f
or || --->  t t t
            t f  t
            f t  t
            f f   f       
not  !        c

console.log(!true)
console.log(!false)


4. Assignment operators

a=5
<!-- b=10
c= a+b -->
a=a+5 ===> a += 5 
a = a-2  ===. a -= 2
a= a*3    === a *=3
a =a/2        a /=10  
<!-- a = a+10 -->
a += 10      a = a+10 
a -=10        a = a-10
a * = 10      a = a*10
a /=10         a = a/10



// 1
console.log((10 + 5 > 12) && (8 % 2 === 0));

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

<!--  conditional statement -->
 5>3  // true
  console.log('true')


  if(statement){
    console.log('')
  }
  let age = 5
  if(age>=18){
    console.log('you are eligible for vote')
  }


if -else
   if(age>=18){
    console.log('you are eligible for vote')
  }else{
        console.log('you are not eligible for vote')
  }


  1. your number is less than 10
  2. even number  
  3. even or odd
  4. negative number  a>= 0 , a<= 0 
  5. negative and possitive

  <!-- else if ladder -->
if(statement){
<!-- code -->
}else if(s2){
   <!-- code -->
}else if(...){

}else{
   <!-- code -->
}

  template literal
  '',""
  ``
  document.write(`hai ${num2}`)

let msg = 'this is a message for students'
console.log(`hai, ${msg}`)


<!-- switch statement -->
let a = 4
switch (variable = 4 ){
  case  value1  1:
  console.log('1)
  case  2 :
    console.log('1)
  case  value3 :
  case  value4 :
    console.log()
}

switch(4){
  case 1 :
  col.
  case 2: 
  c
  case 3:

  case 4 :
  console.log(4)
}
1-7
day =1 monday
day =2 tuesday
 
day 1 - monday

day - 1
print monday

<!-- 9/7/2026 -->

3. ternary

 condition ? left : right
 5 >3 ?  the number is big : 'the number is small' 
  
oop : repeat a bock of code  
       condition /limit
