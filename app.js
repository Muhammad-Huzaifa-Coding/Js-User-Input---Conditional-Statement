// // 1. Write a program to take “city” name as input from user. If  user enters “Karachi”, welcome the user like this:  “Welcome to city of lights”

// let userValue = prompt("Enter city name :")
// if (userValue == "karachi") {
//     alert("Welcome to city of light")
// }

// // 2 . Write a program to take “gender” as input from user.
// let gender = prompt("Are you Male or Female")
// if (gender == "Male") {
//     alert("Good Morning Sir")
// }
// else if ( gender == "Female"){
//     alert("Good Morning Ma'am")   
// }

// // 3. Write a program to take input color of road traffic signal 
// let signalColor = prompt("Please type  a color name of traffic signal")
//  if (signalColor == "Red") {
//     alert("Must Stop")
//  }
//  if (signalColor == "Yellow") {
//     alert("Ready to move")
//  }
//  if (signalColor == "Green") {
//     alert("Move now")
//  }

// // 4.rite a program to take input remaining fuel in car (in litres) from user.
// let fule = prompt("How many liters of fule are reamins in your Car?")
// if (fule < 0.25) {
//     alert("Please refill the fule in your Car")
// }

// // 5.  Run this script, & check whether alert message would be displayed or not.
// // a ( The  given Condition is true )
// let a = 4;
// if (++a === 5){
// alert("given condition for variable a is true");
// }

// // b ( The  given Condition is false )
// let b = 82;
// if (b++ === 83){
// alert("given condition for variable b is true");
// }

// // c  ( In given statement Condition 2 and 4  is true 7 condition 1 and 3 are false )
// let c = 12;
// if (c++ === 13){
// alert("condition 1 is true");
// }
// if (c === 13){
// alert("condition 2 is true");
// }
// if (++c < 14){
// alert("condition 3 is true");
// }
// if(c === 14){
// alert("condition 4 is true");
// }

// // d   ( The  given Condition is true )
// let materialCost = 20000;
// let laborCost = 2000;
// let totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost){
// alert("The cost equals");
// }

// // e  (The  given condition will print True)
//  if (true){
// alert("True");
// }
// if (false){
// alert("False");
// }

// // f (The condition is true because the letter r is less then t in a sequence manner)
// if("car" < "cat"){
//     alert("car is smaller than cat");
//     }

// // 6. Write a program to take input the marks obtained in three subjects & total marks.
// let obtainedMarks = prompt("Enter obtained marks of your subject: ")
// let totalMarks = prompt("Enter Total Marks")
// let percentage = (obtainedMarks*100)/totalMarks

// if (percentage >= 80 )
// {
//     let garde = "A-one"
// let remarks = "Excellent"
// }
// else if ( percentage < 80 && percentage > 69 )
// {
//     let garde = "A "
//     let remarks = "Good"
// }
// else if (percentage < 70 && percentage > 59 )
// {
//     let garde = "B "
//     let remarks = "You need to improve"
// }
// else if (percentage < 60 )
// {
//     let garde = "Fail"
//     let remarks = "Sorry"
// }

// console.log("<h1>Mark Sheet</h1>")
// console.log("<br>")
// console.log("<br>")
// console.log("<br>")
// console.log("Total Marks : " + totalMarks)
// console.log("<br>")
// console.log("Marks Obtained : " + obtainedMarks)
// console.log("<br>")
// console.log("Percentage : " + percentage)
// console.log("<br>")
// console.log("Grade: " + garde )
// console.log("<br>")
// console.log("Remarks: " + remarks)

// // 7. Guess game:
// let  secreteNumber = 7
// let userGuess = prompt("Guess any number between 1 - 10: ")
// if (userGuess == secreteNumber) {
//     console.log("Bingo! Correct answer")
// }
// else if ( userGuess ==  secreteNumber+1) {
//     console.log("Close enough to the correct answer")
// }

// // 8. Write a program to check whether the given number isdivisible by 3.
// let num = prompt("Enter a number: ")
// if( num%3 == 0){
//     alert("The number is divisble by 3")
// }

// // 9. Write a program that checks whether the given input is an even number or an odd number.
// let num1 = prompt("Enter a number: ")
// if( num1%2 == 0){
//     alert("Even number")
// }
// else{
//     alert("Odd number")
// }

// // 10. Write a program that takes temperature as input and shows a message based on following criteria
// let temp = prompt("Enter a Temprature: ")
// if (temp > 40 ){
//     alert("It is too hot outside.")
// }
// else if (temp > 30 ){
//     alert("The Weather today is Normal.”")
// }
// else if (temp > 20 ){
//     alert("Today’s Weather is cool.")
// }
// else if (temp > 10 ){
//     alert("OMG! Today’s weather is so Cool.")
// }

// // 11. . Write a program to create a calculator for +,-,*, / & % using if statements.
// let num1 = parseInt(prompt("Enter First number: "))
// let num2 = parseInt(prompt("Enter Second number: "))
// let operator = prompt("Enter Operator ")
// if (operator == "+") {
//     alert(num1+ num2)
// }
// else if ( operator == "-") {
//     alert(num1 - num2)
// }
// else if ( operator == "*") {
//     alert(num1 * num2)
// }
// else if ( operator == "/") {
//     alert(num1 / num2)
// }
// else if ( operator == "%") {
//     alert(num1% num2)
// }