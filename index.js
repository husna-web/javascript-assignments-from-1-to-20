//assignment chapter #1 ////



// alert("welcome to my website")
// alert("JavaSript Alert \nError please enter a valid password")
// alert("Welcome to JavaSript\nHappy coding!")
// alert("Javascript Alert\nWelcome to js Land....")
// alert("Javascript Alert\nprevent this page from creating additional dialogs")
// alert("Javascript Alert\nHello... I Can run JS through my web browser console")



//assignment chapter #2 ///


// var username = "HUSNA BIBI";

// let myname = "Husna bibi";

// var massage = "Hello World!"
//  alert(massage)

// let studentname = "Husna bibi"
// let age ="40 years old"
// let education = "B,sc M.ed"

// alert (studentname);
// alert (age);
// alert (education);

// var pizza = "PIZZA \n PIZZ \n PIZ \n PI\n P"
// alert (pizza)

// let email = "bibihusna792@gmail.com"

// alert ("my email adress is" + " " + email);

// var book = "A smarter way to learn JavaScript";
// alert("I am trying to learn a book"+" " + book);

// let script =prompt( "can u write java script in html then say yes");
// let ok = "yes"
// if(script===ok){
// document.write(`<p>Yah! i can write javascript in html</p>`);


/// assignment chapter # 3 ///////

//question #1//

// var age
// age = "i am 45 years old"

// alert (age);

//question #2//

// var birth
// birth= "1980"
// alert("my birth year is"+(birth));

//question # 4//

// let visitorName = "John Doe";
// let productTitle = "T-shirt";
// let quantity = 5;
// let storeName = "XYZ Clothing store";

// document.write(visitorName + " ordered " + quantity + " " + productTitle + "(s) on " + storeName);
    
//assignment chapter# 4//


//question #1//

// let firstName = "John", lastName = "Doe", age = 25;

//question #2//

// 5ligal names

// let userName;
// let $price;
// let _total;
// let myVariable1;
// let student_name;

// 5 illegal variable names

// let 1name;
// let user-name;
// let var;
// let @price;
// let first name;

//question #3//

//  Display in browser


// document.write("<h1>Rules for naming JS variables</h1>");

// document.write("Variable names can only contain letters, numbers, $ and _. <br>");
// document.write("For example: $my_1stVariable <br><br>");

// document.write("Variables must begin with a letter, $ or _. <br>");
// document.write("For example: $name, _name or name <br><br>");

// document.write("Variable names are case sensitive. <br><br>");

// document.write("Variable names should not be JS keywords.");


// assignment chapter #5//


//question #1//

// let num1 = +prompt("Enter first number:");
// let num2 = +prompt("Enter second number:");
// let sum = num1 + num2;
// document.write("The sum of " + num1 + " and " + num2 + " is: " + sum);

//question #2//

// substraction

// let num1 = +prompt("Enter first number:");
// let num2 = +prompt("Enter second number:");

// let subtraction = num1 - num2;

// document.write("Subtraction: " + num1 + " - " + num2 + " = " + subtraction + "<br>");

// mutiple//
// let num1 = +prompt("Enter first number:");
// let num2 = +prompt("Enter second number:");

// let multiplication = num1 * num2;

// document.write("Multiplication: " + num1 + " × " + num2 + " = " + multiplication + "<br>");

// division/
// let num1 = +prompt("Enter first number:");
// let num2 = +prompt("Enter second number:");

// let division = num1 / num2;
// document.write("Division: " + num1 + " ÷ " + num2 + " = " + division + "<br>");

// modulus

// let num1 = +prompt("Enter first number:");
// let num2 = +prompt("Enter second number:");

// let modulus = num1 % num2;
// document.write("modulus"+ num1+ "%" + num2+ "="+ modulus+ "<br>");

//question #3//

// a. Declare a variable
// let num;

// // b. Show value after declaration
// document.write("Value after variable declaration is: " + num + "<br><br>");

// // c. Initialize the variable with some number
// num = 5;

// // d. Show initial value
// document.write("Initial value: " + num + "<br><br>");

// // e. Increment the variable
// num++;

// // f. Show value after increment
// document.write("Value after increment is: " + num + "<br><br>");

// // g. Add 7 to the variable
// num = num + 7;

// // h. Show value after addition
// document.write("Value after addition is: " + num + "<br><br>");

// // i. Decrement the variable
// num--;

// // j. Show value after decrement
// document.write("Value after decrement is: " + num + "<br><br>");

// // k. Show remainder after dividing by 3
// let remainder = num % 3;

// // l. Output remainder
// document.write("The remainder is : " + remainder);

//question #3//

// let ticketPrice = 600;
// let numberOfTickets = 5;
// let totalCost = ticketPrice * numberOfTickets;
// document.write("Total cost to buy " + numberOfTickets + " tickets to a movie is " + totalCost + " PKR");

// question #4//

// document.write("Table of 4 <br><br>");
// for (let i = 1; i <= 10; i++) {
//     document.write("4 x " + i + " = " + (4 * i) + "<br>");
// }

// question #5//
// let celsiusTemp = 25;
// let fahrenheitTemp = (celsiusTemp * 9/5) + 32;
// document.write(celsiusTemp + "°C is " + fahrenheitTemp + "°F<br>");

// let fahrenheitTemp2 = 70;
// let celsiusTemp2 = (fahrenheitTemp2 - 32) * 5/9;
// document.write(fahrenheitTemp2 + "°F is " + celsiusTemp2 + "°C");

// question #7//

// let item1 = 650
// let item2 =  100
// let quantityItem1 = 3;
// let quantityItem2 = 7;
// {let totalCost = (item1 * quantityItem1 ) + (item2 * quantityItem2)+ 100;
//     document.write("Price of item 1 is " + item1 + " PKR<br>");
//      document.write("Quantity of item 1 is " + quantityItem1+ "<br>");
//     document.write("Price of item 2 is " + item2 + " PKR<br>");
//    document.write("shipping charges is 100 PKR<br>");
//     document.write("Quantity of item 2 is " + quantityItem2 + "<br>");
//     document.write("Total cost of your order is " + totalCost + " PKR<br><br>");
// }
// question #8//
// let totalMarks = 980;
// let marksObtained = 804;
// let percentage = (marksObtained / totalMarks) * 100;
// document.write("Total marks: " + totalMarks + "<br>");
// document.write("Marks obtained: " + marksObtained + "<br>");
// document.write("Percentage: " + percentage + "%<br><br>");

// question #9//

// let usDollar = 10;
// let saudiRiyal = 25;
// let totalCurrency = (usDollar * 104.80) + (saudiRiyal * 28);
// document.write("<h1> Currency in PKR </h1><br>");
// document.write("Total currency in PKR: " + totalCurrency);

// question #10//

// let num = 10;
// let result = ((num + 5) * 10) / 2;
// document.write("The result of the expression is: " + result);

// question #11//

// let currentYear = 2016;
// let birthYear = 1992;
// let age = currentYear - birthYear;
// document.write("Current Year: " + currentYear + "<br>");
// document.write("Birth Year: " + birthYear + "<br>");
// document.write("Your Age is: " + age);

// question #12//

// let radius = 20;
// let circumference = 2 * Math.PI * radius;
// let area = Math.PI * Math.pow(radius, 2);
// document.write("Radius of a circle: " + radius + "<br>");
// document.write("The circumference is: " + circumference.toFixed(2) + "<br>");
// document.write("The area is: " + area.toFixed(2));

// question #13//

// let favoriteSnack = "chocolate chip";
// let currentAge = 15;
// let maxAge = 65;
// let amountPerDay = 3;
// let totalSnacks = (maxAge - currentAge) * amountPerDay;
// document.write("Favorite Snack: " + favoriteSnack + "<br>");
// document.write("Current Age: " + currentAge + "<br>");
// document.write("Maximum Age: " + maxAge + "<br>");
// document.write("Amount per day: " + amountPerDay + "<br>");
// document.write("Total Snacks to be eaten: " + totalSnacks + "<br><br>");

// Assignment chapter # 6

// question #1//

// let a = 10;
// document.write("The value of a is: " + a + "<br><br>");


// document.write("the value of ++a is"+ ++a + "<br>");
// document.write("now the value of a++ is"+ ++a + "<br><br>");
// document.write("the value of --a is"+ --a + "<br><br>");
// document.write("the value of --a is"+ --a + "<br><br>");

// question #2//
// let a = 2, b = 1;
// let result = --a - --b + ++b + b--;
// document.write("a is: " + a + "<br>");
// document.write("b is: " + b + "<br>");
// document.write("result is: " + result);

// question #3//

// let name = prompt("Enter your name:");
// document.write("Hello, " + name + "! Welcome to our website.");

// let number = +prompt("Enter a number to show its multiplication table:");
// if (isNaN(number)) {
//     document.write("Please enter a valid number.");
// } else {
//     document.write("Multiplication Table of " + number + "<br><br>");
//     for (let i = 1; i <= 10; i++) {
//         document.write(number + " x " + i + " = " + (number * i) + "<br>");
//     }
// }

// // question #6//
// let subject1 = prompt("Enter name of subject 1:");
// let subject2 = prompt("Enter name of subject 2:");
// let subject3 = prompt("Enter name of subject 3:");
// let totalMarks = 100;
// let marks1 = +prompt("Enter marks obtained in " + subject1 + ":");
// let marks2 = +prompt("Enter marks obtained in " + subject2 + ":");
// let marks3 = +prompt("Enter marks obtained in " + subject3 + ":");
// let percentage1 = (marks1 / totalMarks) * 100;
// let percentage2 = (marks2 / totalMarks) * 100;
// let percentage3 = (marks3 / totalMarks) * 100;
// let overallPercentage = ((marks1 + marks2 + marks3) / (totalMarks * 3)) * 100;
// document.write("<table border='1'>");
// document.write("<tr><th>Subject</th><th>Total Marks</th><th>Marks Obtained</th><th>Percentage</th></tr>");
// document.write("<tr><td>" + subject1 + "</td><td>" + totalMarks + "</td><td>" + marks1 + "</td><td>" + percentage1.toFixed(2) + "%</td></tr>");
// document.write("<tr><td>" + subject2 + "</td><td>" + totalMarks + "</td><td>" + marks2 + "</td><td>" + percentage2.toFixed(2) + "%</td></tr>");
// document.write("<tr><td>" + subject3 + "</td><td>" + totalMarks + "</td><td>" + marks3 + "</td><td>" + percentage3.toFixed(2) + "%</td></tr>");
// document.write("<tr><th colspan='3'>Overall Percentage</th><th>" + overallPercentage.toFixed(2) + "%</th></tr>");

// assignment chapter # 9-11

// question #1//

// let city = prompt("Enter city name:");
// if (city.toLowerCase() === "karachi") {
//     alert("Welcome to the city of lights!");
// } else {
//     alert("Welcome to " + city + "!");
// }

// question #2//
// let gender = prompt("Enter your gender (male/female):");
// if (gender.toLowerCase() === "male") {
//     alert("Good Morning Sir!");
// } else if (gender.toLowerCase() === "female") {
//     alert("Good Morning Ma'am!");
// } else {
//     alert("Good Morning!");
// }

// question #3//

// let trafficSignal = prompt("Enter traffic signal color (red/yellow/green):");
// if (trafficSignal.toLowerCase() === "red") {
//     alert("Must Stop");
// } else if (trafficSignal.toLowerCase() === "yellow") {
//     alert("Ready to move");
// } else if (trafficSignal.toLowerCase() === "green") {
//     alert("Move now");
// } else {
//     alert("Invalid traffic signal color");
// }

// question #4//

// let fuel = +prompt("Enter remaining fuel in liters:");
// if (fuel < 0.25) {
//     alert("Please refill the fuel in your car");
// } else {
//     alert("You have enough fuel");
// }

// question #5//

// let a = 4;
// if (++a === 5) {
//     alert("given condition for variable a is true");
// }

// let b = 82;
// if (b++ === 83) {
//     alert("given condition for variable b is true");
// }

// let c = 12;
// if (c++ === 13) {
//     alert("condition 1 is true");

// }
// if (c === 13) {
//     alert("condition 2 is true");
// }

// let materialCost = 20000;
// let laborCost = 2000;
// let totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost) {
//     alert("The cost equals");
// }

// question #6//

// let obtainedMarks = +prompt("Enter obtained marks:");
// let totalMarks = +prompt("Enter total marks:");
// let percentage = (obtainedMarks / totalMarks) * 100;
// let grade, remarks;
// if (percentage >= 80) {
//     grade = "A-one";
//     remarks = "Excellent";
// } else if (percentage >= 70) {
//     grade = "A";
//     remarks = "Good";
// } else if (percentage >= 60) {
//     grade = "B";
//     remarks = "You need to improve";
// } else {
//     grade = "Fail";
//     remarks = "Sorry";
// }
// document.write("Total Marks: " + totalMarks + "<br>");
// document.write("Marks Obtained: " + obtainedMarks + "<br>");
// document.write("Percentage: " + percentage.toFixed(2) + "%<br>");
// document.write("Grade: " + grade + "<br>");
// document.write("Remarks: " + remarks + "<br><br>");

// question #7//

// let secretNumber = 7;
// let userGuess = +prompt("Guess the secret number (between 1 and 10):");
// if (userGuess === secretNumber) {
//     alert("Bingo! Correct answer.");
// } else if (userGuess === secretNumber + 1 || userGuess === secretNumber - 1) {
//     alert("Close enough to the correct answer.");
// } else {
//     alert("Wrong guess. Try again!");
// }

// question #8//

// let number = +prompt("Enter a number:");
// if (number % 3 === 0) {
//     alert(number + " is divisible by 3");
// } else {
//     alert(number + " is not divisible by 3");
// }

// question #9//

// let number = +prompt("Enter a number:");
// if (number % 2 === 0) {
//     alert(number + " is an even number");
// } else {
//     alert(number + " is an odd number");
// }

// question #10//

// let temperature = +prompt("Enter the temperature:");
// if (temperature > 40) {
//     alert("It is too hot outside.");
// } else if (temperature > 30) {
//     alert("The Weather today is Normal.");
// } else if (temperature > 20) {
//     alert("Today’s Weather is cool.");
// } else if (temperature > 10) {
//     alert("OMG! Today’s weather is so Cool.");
// } else {
//     alert("It's very cold outside.");
// }

// question #11//

// let firstNumber = +prompt("Enter the first number:");
// let secondNumber = +prompt("Enter the second number:");
// let operation = prompt("Enter the operation (+, -, *, /, %):");
// let result;
// if (operation === "+") {
//     result = firstNumber + secondNumber;
// } else if (operation === "-") {
//     result = firstNumber - secondNumber;
// } else if (operation === "*") {
//     result = firstNumber * secondNumber;
// } else if (operation === "/") {
//     result = firstNumber / secondNumber;
// } else if (operation === "%") {
//     result = firstNumber % secondNumber;
// } else {
//     alert("Invalid operation");
// }

// if (result !== undefined) {
//     alert("The result of " + firstNumber + " " + operation + " " + secondNumber + " is: " + result);
// }


// assignment chapter # 12-13

// question #1//

// let character = prompt("Enter a character:");
// if (character >= 'A' && character <= 'Z') {
//     alert(character + " is an uppercase letter.");
// } else if (character >= 'a' && character <= 'z') {
//     alert(character + " is a lowercase letter.");
// } else if (character >= '0' && character <= '9') {
//     alert(character + " is a digit.");
// } else {
//     alert(character + " is a special character.");
// }

// question #2//

// let num1 = +prompt("Enter the first integer:");
// let num2 = +prompt("Enter the second integer:");
// if (num1 > num2) {
//     alert(num1 + " is larger than " + num2);
// } else if (num2 > num1) {
//     alert(num2 + " is larger than " + num1);
// } else {
//     alert("Both numbers are equal.");
// }

// question #3//

// let number = +prompt("Enter a number:");
// if (number > 0) {
//     alert(number + " is a positive number.");
// } else if (number < 0) {
//     alert(number + " is a negative number.");
// } else {
//     alert("The number is zero.");
// }

// question #4//

// let character = prompt("Enter a character:");
// if (character === 'a' || character === 'e' || character === 'i' || character === 'o' || character === 'u' || character === 'A' || character === 'E' || character === 'I' || character === 'O' || character === 'U') {
//     alert(character + " is a vowel.");
// } else {
//     alert(character + " is not a vowel.");
// }

// question #5//

// let password = "mySecret123";
// let userInput = prompt("Enter your password:");
// if (userInput === "") {
//     alert("Please enter your password");
// } else if (userInput === password) {
//     alert("Correct! The password you entered matches the original password.");
// } else {
//     alert("Incorrect password. Please try again.");
// }

// question #6//

// let greeting;
// let hour = 13;
// if (hour < 18) {
//     greeting = "Good day";
// } else {
//     greeting = "Good evening";
// }
// alert(greeting);

// question #7//

// let time = +prompt("Enter time in 24-hour format (e.g., 1900 for 7 PM):");
// if (time >= 0000 && time < 1200) {
//     alert("Good morning!");
// } else if (time >= 1200 && time < 1700) {
//     alert("Good afternoon!");
// } else if (time >= 1700 && time < 2100) {
//     alert("Good evening!");
// } else if (time >= 2100 && time <= 2359) {
//     alert("Good night!");
// } else {
//     alert("Invalid time format. Please enter a valid time.");
// }

// assignment chapter # 14-16

// question #1//
// let studentNames = [];

// question #2//
// let studentNames = new Array();

// question #3//
// let stringArray = ["apple", "banana", "cherry"];

// question #4//
// let numberArray = [1, 2, 3, 4, 5];

// question #5//
// let booleanArray = [true, false, true];

// question #6//
// let mixedArray = ["John", 25, true, "Doe", 3.14];

// question #7//
// let qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
// document.write("<h1>Qualifications:</h1><br>");
// for (let i = 0; i < qualifications.length; i++) {
//     document.write((i + 1) + ") " + qualifications[i] + "<br>");
// }

// question #8//

// let studentNames = ["Michael", "John", "Tony"];

// let studentScores = [320, 230, 480];

// let totalMarks = 500;

// document.write("Score of " + studentNames[0] + " is " + studentScores[0] + ". Percentage: " + ((studentScores[0] / totalMarks) * 100).toFixed(2) + "%<br>");
// document.write("Score of " + studentNames[1] + " is " + studentScores[1] + ". Percentage: " + ((studentScores[1] / totalMarks) * 100).toFixed(2) + "%<br>");
// document.write("Score of " + studentNames[2] + " is " + studentScores[2] + ". Percentage: " + ((studentScores[2] / totalMarks) * 100).toFixed(2) + "%<br>");

// question #9//

// let colorNames = ["Red", "Green", "Blue"];
// document.write("Initial colors: " + colorNames.join(", ") + "<br><br>");
// let colorToAddBeginning = prompt("Enter a color to add to the beginning:");
// colorNames.unshift(colorToAddBeginning);
// document.write("After adding color to the beginning: " + colorNames.join(", ") + "<br><br>");
// let colorToAddEnd = prompt("Enter a color to add to the end:");
// colorNames.push(colorToAddEnd);
// document.write("After adding color to the end: " + colorNames.join(", ") + "<br><br>");
// colorNames.unshift("Yellow", "Purple");
// document.write("After adding two colors to the beginning: " + colorNames.join(", ") + "<br><br>");
// colorNames.shift();
// document.write("After removing the first color: " + colorNames.join(", ") + "<br><br>");
// colorNames.pop();
// document.write("After removing the last color: " + colorNames.join(", ") + "<br><br>");

// question #10//

// let studentScores = [320, 230, 480, 120];
// document.write("Scores of students: " + studentScores.join(", ") + "<br><br>");
// studentScores.sort(function(a, b) { return a - b; });
// document.write("Ordered scores of students: " + studentScores.join(", ") + "<br><br>");

// question #11//

// let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
// document.write("Cities list: " + cities.join(", ") + "<br><br>");
// let selectedCities = cities.slice(2, 4);
// document.write("Selected cities list: " + selectedCities.join(", ") + "<br><br>");

// question #12//

// let arr = ["This", "is", "my", "cat"];
// let sentence = arr.join(" ");
// document.write("Array: " + arr.join(", ") + "<br><br>");
// document.write("String: " + sentence);

// question #13//

// let devices = ["Keyboard", "Mouse", "Printer", "Monitor"];
// document.write("Devices: " + devices.join(", ") + "<br><br>");
// document.write("Out: "+"<br>" + devices[0] + "<br>");
// document.write("Out: "+"<br>" + devices[1] + "<br>");
// document.write("Out: "+"<br>" + devices[2] + "<br>");
// document.write("Out: "+"<br>" + devices[3] + "<br>");

// question #14//

// let devices = ["Keyboard", "Mouse", "Printer", "Monitor"];
// document.write("Devices: " + devices.join(", ") + "<br><br>");
// document.write("Out: "+"<br>" + devices[3] + "<br>");
// document.write("Out: "+"<br>" + devices[2] + "<br>");
// document.write("Out: "+"<br>" + devices[1] + "<br>");
// document.write("Out: "+"<br>" + devices[0] + "<br>");


// assignment chapter # 17-20

// question #1//

// let multiDimensionalArray = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ];

// question #2//

// let multiDimensionalArray = [
//     [0, 1, 2, 3],
//     [1, 0, 1, 2],
//     [2, 1, 0, 1]
// ];



// question #3//

// for (let i = 1; i <= 10; i++) {
//     document.write(i + "<br>");
// }

// question #4//

// let tableNumber = +prompt("Enter a number to show its multiplication table:");
// let tableLength = +prompt("Enter the length of the multiplication table:");
// document.write("Multiplication Table of " + tableNumber + "<br><br>");
// for (let i = 1; i <= tableLength; i++) {
//     document.write(tableNumber + " x " + i + " = " + (tableNumber * i) + "<br>");
// }

// question #5//

// let fruits = ["apple", "banana", "mango", "orange", "strawberry"];
// document.write("Fruits: " + fruits.join(", ") + "<br><br>");
// for (let i = 0; i < fruits.length; i++) {
//     document.write("Element at index " + i + " is " + fruits[i] + "<br>");
// }

// question #6//

// document.write("<h3>Counting:</h3><br>");
// for (let i = 1; i <= 15; i++) {
//     document.write(i + ", ");
// }

// document.write("<h3>Reverse Counting:</h3><br>");
// for (let i = 10; i >= 1; i--) {
//     document.write(i + ", ");
// }

// document.write("<h3>Even:</h3><br>");
// for (let i = 0; i <= 20; i += 2) {
//     document.write(i + ", ");
// }

// document.write("<h3>Odd:</h3><br>");
// for (let i = 1; i <= 20; i += 2) {
//     document.write(i + ", ");
// }

// document.write("<h3>Series:</h3><br>");
// for (let i = 2; i <= 20; i += 2) {
//     document.write(i + "k, ");
// }

// question #7//

// let A = ["cake", "apple pie", "cookie", "chips", "patties"];
// let userInput = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?").toLowerCase();
// let found = false;
// for (let i = 0; i < A.length; i++) {
//     if (A[i].toLowerCase() === userInput) {
//         alert(userInput + " is available at index " + i + " in our bakery.");
//         found = true;
//         break;
//     }
// }
// if (!found) {
//     alert("We are sorry. " + userInput + " is not available in our bakery.");
// }

// question #8//

// let A = [24, 53, 78, 91, 12];
// let largest = A[0];
// for (let i = 1; i < A.length; i++) {
//     if (A[i] > largest) {
//         largest = A[i];
//     }
// }
// document.write("Array items: " + A.join(", ") + "<br><br>");
// document.write("The largest number is: " + largest);


// question #9//

// let A = [24, 53, 78, 91, 12];
// let smallest = A[0];
// for (let i = 1; i < A.length; i++) {
//     if (A[i] < smallest) {
//         smallest = A[i];
//     }
// }
// document.write("Array items: " + A.join(", ") + "<br><br>");
// document.write("The smallest number is: " + smallest);

// question #10//

// for (let i = 1; i <= 20; i++) {
//     document.write(i * 5 + ", ");
// }

// question #11//

// let A = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// let B = A.slice(0, 5);
// document.write("Original array: " + A.join(", ") + "<br><br>");
// document.write("First 5 elements: " + B.join(", "));

// question #12//

// let A = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// let B = A.slice(5);
// document.write("Original array: " + A.join(", ") + "<br><br>");
// document.write("Last 5 elements: " + B.join(", "));

// question #13//

// let A = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// let B = A.slice(2, 5);
// document.write("Original array: " + A.join(", ") + "<br><br>");
// document.write("Elements from index 2 to 4: " + B.join(", "));

// question #14//

// let A = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// let B = A.slice(3, 7);
// document.write("Original array: " + A.join(", ") + "<br><br>");
// document.write("Elements from index 3 to 6: " + B.join(", "));

// question #15//

// let A = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// let B = A.slice(0, 10);
// document.write("Original array: " + A.join(", ") + "<br><br>");
// document.write("All elements: " + B.join(", "));











