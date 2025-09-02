//Task 1: Identify which of the following variable names are legal and which are illegal:
// a) myVariable  = legal
// b) 123variable =illegal
// c) _special    =legal
// d) first name  =illegal
// e) 7eleven     =illegal
// f) $price      =Legal
// g) your-variable  =illegal


// Task 2: Assignment Operators
// - Create a variable named total and initialize it to 10.
// - Use the += operator to add 5 to total.
// - Use the -= operator to subtract 3 from total.
// - Use the *= operator to multiply total by 2.
// - Use console.log() to display the final value of total.

var total=10;
// Add 5 in total 
total +=5;
console.log(total);
//Subtract 3 in total
total -=3;
console.log(total);
//Mutiply total to 2
total *=2;
console.log(total);

// Task 3: Prompt and Variables (Math):
// Ask the user for two numbers using prompt and store them in variables.Then,
// calculate and display the sum of those numbers.

var first_number=parseFloat(prompt("Enter first number"));
var second_number=parseFloat(prompt("Enter second number"));
total=first_number+second_number;
alert("The total sum of two number is "+total);

// Task 4: String Concatenation:
// Create variables for a book title, author, and year of publication. Use string
// concatenation to create a sentence that introduces the book.
// For example, "The book 'Title' by Author was published in Year."

var title="Atomic Habits";
var author= "James Clear";
var publication="October 16, 2018";
// para= "The book"+ title + "by" +author + "was published in" + publication.
console.log("The book" + " "+ title + " " + "by" + " " +author + " "+ "was published" +" "+ publication
);
// console.log(`The book ${title} by ${author} was published in ${publication}. `);

// Task 5: Checking Even or Odd
// - Create a program that prompts the user to enter a number.
// - Use an if-else statement to check if the number is even or odd.
// - Display a message indicating whether the number is even or odd.

var num=parseFloat(prompt("Enter any number"));
if(num % 2 === 0) {
  alert("The number is even.");
  
} else {
  alert("The number is odd.");
}

//Task 6: Grade Calculation  
// Create a program that prompts the user to enter their exam score (out of 100).
// Use if-else statements to determine the letter grade based on the - following
// scale:
// - 90-100: A
// - 80-89: B
// - 70-79: C
// - 60-69: D
// - Below 60: F

var score=+prompt("Enter your exam score");
if(score >= 90 && score <= 100){
  alert("You got an A grade");
}
else if(score >= 80  && score <= 89){
  alert("You got a B grade"); 
}
else if(score >= 70  && score <= 79){
  alert("You got a C grade");
}
else if(score >= 60  && score <= 69){
  alert("You got a D grade");
}
else{
  alert("You are fail")
}

//Task 7: Maximum of Three Numbers
// Create a program that prompts the user to enter three numbers.
// Use if-else statements to find and display the maximum of the three numbers.

var num1 = +prompt("Enter the first number:");
var num2 = +prompt("Enter the second number:");
var num3 = +prompt("Enter the third number:");
var max;

if (num1 >= num2 && num1 >= num3) {
  max = num1;
} else if (num2 >= num1 && num2 >= num3) {
  max = num2;
} else {
  max = num3;
}

alert("The maximum number is: " + max);

// Task 8: Odd or Even Sum
// Write a program that calculates the sum of all even numbers from 1 to 100 using
// a loop and the post-increment operator. Display the sum.


var sum = 0;
var i = 1;

while (i <= 100) {
  if (i % 2 === 0) {
    sum += i;
  }
  i++; // post-increment
}

console.log("The sum of even numbers from 1 to 100 is: " + sum);

// Task 9: Output ?
// a = ? , b= ? , c =? , result =?

// 1) var a=5; b=3; c=7; result = a++ - ++c + b + ++c - b++ ;
    console.log( 5  - 8 + 3 + 9 -  3);

// 2) var a=1; b=2; c=0; result = ++a - --a + ++c + c - a++ + --b ;
    console.log(2 - 1 + 1 + 1 - 1 + 1);

// 3) var a=2; b=4; c=6; result = a++ - --b + c-- + b++ - ++c;
    console.log(2 - 3 + 6 + 4 - 7);

// 4) var a=10; b=5; c=8; result = ++a + --b - c++ - ++c + b--;
    console.log(11 + 4 -8 - 10 + 4);

// 5) var a= 3; b=2; c=1; result = b-- - --a + ++c - a++ + ++b - a;
    console.log(2 - 2 +2 - 2 + 2 - 3);

// 6) var a=1; b=5; c=3; result = ++c + a-- - b++ + c-- - --a;
    console.log(4 + 1 - 5 + 4 - 0);

// 7) var a=7; b=0 c=1; result = ++c - a-- + --b + b++ - --c + c;
    console.log(2 - 7 +(-1) + (-1) -1  +1);

// 8) var a=3; b=4; c=9; result = --a + ++b + c-- - b++ + ++c - --c - --b;
    console.log(2 + 5 + 9 - 5 + 9 - 8 - 5);

// 9) var a=6; b=1; c=3; result = c++ - b + a-- - --c + b ;
    console.log(3 - 1 + 6 -3 + 1);

// 10) var a=10; b=5; c=8; result = a + --b - c - ++c + b-- + a++ ;
    console.log(10 + 4 - 8 - 9 + 4 + 10 );


