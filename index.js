// chapter #21 

// question 1

// let firstname = prompt("Enter your first name:");
// let lastname = prompt("Enter your last name:");
// let fullname = firstname + " " + lastname;
// alert("Your full name is: " + fullname);

// question 2

// let mobileModel = prompt("Enter your favorite mobile phone model:");
// let lengthofmobileModel = mobileModel.length;
// document.write("My favorite phone is: " + mobileModel + "<br>");
// document.write("Length of string: " + lengthofmobileModel);

// question 3

// let word = "Pakistani";
// let indexOfn = word.indexOf("n");
// document.write("String: " + word + "<br>");
// document.write("Index of 'n': " + indexOfn);

// question 4

// let word = "Hello World";
// let lastIndexOfl = word.lastIndexOf("l");
// document.write("String: " + word + "<br>");
// document.write("Last index of 'l': " + lastIndexOfl);

// question 5

// let word = "Pakistani";
// let charAt3 = word.charAt(3);
// document.write("String: " + word + "<br>");
// document.write("Character at index 3: " + charAt3);

// question 6

// 
// let firstname = prompt("Enter your first name:");
// let lastname = prompt("Enter your last name:");
// let fullname = firstname.concat(" ", lastname);
// alert("Your full name is: " + fullname);

// question 7

// let city = "Hyderabad";
// let newCity = city.replace("Hyder", "Islam");
// document.write("City: " + city + "<br>");
// document.write("After replacement: " + newCity);

// question 8

// let message = "Ali and Sami are best friends. They play cricket and football together.";
// let newMessage = message.replace(/and/g, "&");
// document.write("Message: " + message + "<br>");
// document.write("After replacement: " + newMessage);

// question 9

// let string = "472";
// let number = parseInt(string);
// document.write("String: " + string + "<br>");
// document.write("Number: " + number + "<br>");
// document.write("Type of number: " + typeof number);

// question 10

// let userInput = prompt("Enter a string:");
// let upperCaseInput = userInput.toUpperCase();
// document.write("User input: " + userInput + "<br>");
// document.write("Upper case: " + upperCaseInput);

// question 11

// let userInput = prompt("Enter a string:");
// let titleCaseInput = userInput.toLowerCase().split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
// document.write("User input: " + userInput + "<br>");
// document.write("Title case: " + titleCaseInput);

// question 12

// let num = 35.36;
// let numString = num.toString().replace(".", "");
// document.write("Number: " + num + "<br>");
// document.write("Result: " + numString);

// question 13

// let username = prompt("Enter a username:");
// if (username.includes("@") || username.includes(".") || username.includes(",") || username.includes("!")) {
//     alert("Please enter a valid username without special characters (@, ., ,, !).");
// } else {
//     alert("Username is valid.");
// }

// question 14


// let A = ["cake", "apple pie", "cookie", "chips", "patties"];
// let userInput = prompt("Welcome to ABC Bakery. What do you want to order?").toLowerCase();
// let found = false;

// for (let i = 0; i < A.length; i++) {

//     if (A[i] === userInput) 
//         {
//         document.write(userInput + " is available at index " + i + " in our bakery.");
//         found = true;
//         break;
//     }
// }
// if (!found) {
//     document.write("We are sorry. " + userInput + " is not available in our bakery.");
// }

// question 15

// let password = prompt("Enter a password:");
// let isValid = true;

// if (password.length < 6) {
//     alert("Password must be at least 6 characters long.");
//     isValid = false;
// }
// if (!/^[a-zA-Z]/.test(password)) {
//     alert("Password must start with a letter.");
//     isValid = false;
// }
// if (!/[a-zA-Z0-9]/.test(password)) {
//     alert("Password can only contain letters and numbers.");
//     isValid = false;
// }
// if (isValid) {
//     alert("Password is valid.");
// }

// q charactersuestion 16

// let university = "University of Karachi";
// let characters = university.split("");

// for (let i = 0; i < characters.length; i++) {
//     document.write(characters[i] + "<br>");
// }

// question 17

// let userinput = prompt("enter a string:");
// let lastcharacter = userinput[userinput.length -1];
// document.write("Last character of the string is: " + lastcharacter);

// question 18

// let text = "The quick brown fox jumps over the lazy dog.";
// let count = (text.match(/the/gi) || []).length;
// document.write("Text: " + text + "<br>");
// document.write("There are " + count + " occurrences of the word 'the'.");

// let text = "My phone number is 03001234567 and my code is 786.";
// let count = (text.match(/\d/g) || []).length;
// document.write("count: " + text + "<br>");
// document.write("There are " + count + " numbers in the count");

// Assignment # 26-30

// question 1

// let num = parseFloat(prompt("Enter a positive floating-point number:"));

// if (num > 0) {
//     let rounded = Math.round(num);
//     let floored = Math.floor(num);
//     let ceiled = Math.ceil(num);
//     document.write("Number: " + num + "<br>");
//     document.write("Rounded value: " + rounded + "<br>");
//     document.write("Floor value: " + floored + "<br>");
//     document.write("Ceil value: " + ceiled + "<br>");
// } else {
//     alert("Please enter a positive floating-point number.");
// }

// question 2

// let num = parseFloat(prompt("Enter a negative floating-point number:"));
// if (num < 0) {
//     let rounded = Math.round(num);
//     let floored = Math.floor(num);
//     let ceiled = Math.ceil(num);
//     document.write("Number: " + num + "<br>");
//     document.write("Rounded value: " + rounded + "<br>");
//     document.write("Floor value: " + floored + "<br>");
//     document.write("Ceil value: " + ceiled + "<br>");
// } else {
//     alert("Please enter a negative floating-point number.");
// }


// question 3

// let num = -4;
// let absValue = Math.abs(num);
// document.write("The absolute value of " + num + " is " + absValue);

// question 4

// let diceRoll = Math.floor(Math.random() * 6) + 1;
// document.write("Random dice value: " + diceRoll);

// question 5

// let coinFlip = Math.random() < 0.5 ? "Heads" : "Tails";
// document.write("Random coin value: " + coinFlip);

// question 6

// let randomNumber = Math.floor(Math.random() * 100) + 1;
// document.write("Random number between 1 and 100: " + randomNumber);

// question 7

// let userWeight = prompt("Enter your weight in kilograms:");
// let weightInKg = parseFloat(userWeight);
// if (!isNaN(weightInKg)) {
//     document.write("The weight of the user is " + weightInKg + " kilograms.");
// } else {
//     alert("Please enter a valid weight in kilograms.");
// }

// question 8

// let secretNumber = Math.floor(Math.random() * 10) + 1;
// let userGuess = parseInt(prompt("Guess the secret number between 1 and 10:"));
// if (userGuess === secretNumber) {
//     alert("Congratulations! You guessed the secret number.");
// } else {
//     alert("Sorry, the secret number was " + secretNumber + ". Try again!");
// }

// Assignment # 31-34

// question 1

// let currentDate = new Date();
// document.write("Current date and time: " + currentDate);

// question 2

// let currentDate = new Date();
// let currentMonth = currentDate.getMonth();
// let monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
// document.write("Current month: " + monthNames[currentMonth]);

// question 3

// let currentDate = new Date();
// let currentDay = currentDate.getDay();
// let dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
// document.write("Today is: " + dayNames[currentDay]);

// question 4

// let currentDate = new Date();
// let currentDay = currentDate.getDay();
// if (currentDay === 0 || currentDay === 6) {
//     document.write("It's a fun day!");
// } else {
//     document.write("It's a working day.");
// }

// question 5

// let currentDate = new Date();
// let currentDateOfMonth = currentDate.getDate();
// if (currentDateOfMonth < 16) {
//     document.write("First fifteen days of the month.");
// } else {
//     document.write("Last days of the month.");
// }

// question 6

// let currentDate = new Date();
// let currentTime = currentDate.getTime();
// let currentHours = currentDate.getHours();
// document.write("Current date: " + currentDate + "<br>");
// document.write("Elapsed milliseconds since January 1, 1970: " + currentTime + "<br>");
// document.write("Elapsed minutes since January 1, 1970: " + Math.floor(currentTime / (1000 * 60)) + "<br>");
// document.write("Current hour: " + currentHours);

// question 7

// let currentDate = new Date();
// let currentHours = currentDate.getHours();
// if (currentHours < 12) {
//     document.write("It's AM.");
// } else {
//     document.write("It's PM.");
// }

// question 8

// let laterDate = new Date("December 31, 2020");
// document.write("Later date: " + laterDate);

// question 9

// let ramadanStartDate = new Date("June 18, 2015");
// let currentDate = new Date();
// let timeDifference = currentDate.getTime() - ramadanStartDate.getTime();
// let daysPassed = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
// document.write(daysPassed + " days have passed since June 18, 2015.");

// question 10

// let referenceDate = new Date("January 1, 2015");
// let currentDate = new Date();
// let timeDifference = currentDate.getTime() - referenceDate.getTime();
// let secondsPassed = Math.floor(timeDifference / 1000);
// document.write("Seconds passed since January 1, 2015: " + secondsPassed);

// question 11

// let currentDate = new Date();
// let currentHours = currentDate.getHours();
// let oneHourAgo = new Date(currentDate.getTime() - (60 * 60 * 1000));
// document.write("Current date and time: " + currentDate + "<br>");
// document.write("1 hour ago, it was: " + oneHourAgo);

// question 12

// let currentDate = new Date();
// let hundredYearsAgo = new Date(currentDate.getFullYear() - 100, currentDate.getMonth(), currentDate.getDate());
// document.write("Current date: " + currentDate + "<br>");
// document.write("100 years back, it was: " + hundredYearsAgo);

// question 13

// let userAge = parseInt(prompt("Enter your age:"));
// let currentDate = new Date();
// let birthYear = currentDate.getFullYear() - userAge;
// document.write("Your age: " + userAge + "<br>");
// document.write("Your birth year is: " + birthYear);

// question 14

// let customerName = prompt("Enter your name:");
// let currentMonth = new Date().getMonth();
// let monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
// let currentMonthName = monthNames[currentMonth];

// let numberOfUnits = parseFloat(prompt("Enter number of units consumed:"));
// let chargesPerUnit = 16;
// let netAmountPayable = numberOfUnits * chargesPerUnit;
// let latePaymentSurcharge = 350;
// let grossAmountPayable = netAmountPayable + latePaymentSurcharge;

// document.write("<h1>K-Electric Bill</h1>");
// document.write("Customer Name: <b>" + customerName + "</b><br>");
// document.write("Month: <b>" + currentMonthName + "</b><br>");

// document.write("Number of units: <b>" + numberOfUnits.toFixed(2) + "</b><br>");
// document.write("Charges per unit: <b>" + chargesPerUnit.toFixed(2) + "</b><br><br>");

// document.write("Net Amount Payable (within Due Date): <b>" + netAmountPayable.toFixed(2) + "</b><br>");
// document.write("Late Payment Surcharge: <b>" + latePaymentSurcharge.toFixed(2) + "</b><br>");
// document.write("Gross Amount Payable (after Due Date): <b>" + grossAmountPayable.toFixed(2) + "</b><br>");

// Assignment # 35-38

// question 1

// function displayCurrentDateTime() {
//     let currentDate = new Date();
//     document.write("Current date and time: " + currentDate);
// }
// displayCurrentDateTime();

// question 2

// function greetUser(firstName, lastName) {
//     let fullName = firstName + " " + lastName;
//     alert("Hello, " + fullName + "!");
// }
// let firstName = prompt("Enter your first name:");
// let lastName = prompt("Enter your last name:");
// greetUser(firstName, lastName);

// question 3

// function addNumbers(num1, num2) {
//     return num1 + num2;
// }
// let number1 = parseFloat(prompt("Enter the first number:"));
// let number2 = parseFloat(prompt("Enter the second number:"));
// let sum = addNumbers(number1, number2);
// document.write("The sum of " + number1 + " and " + number2 + " is: " + sum);

// question 4

// function calculator(num1, num2, operator) {
//     let result;
//     switch (operator) {
//         case "+":
//             result = num1 + num2;
//             break;
//         case "-":
//             result = num1 - num2;

//         case "*":
//             result = num1 * num2;
//             break;
//         case "/":
//             result = num1 / num2;
//             break;
//         case "%":
//             result = num1 % num2;
//             break;
//         default:
//             return "Invalid operator";
//     }
//     return result;
// }
// let number1 = parseFloat(prompt("Enter the first number:"));
// let number2 = parseFloat(prompt("Enter the second number:"));
// let operator = prompt("Enter an operator (+, -, *, /, %):");
// let calculationResult = calculator(number1, number2, operator);
// document.write("Result: " + calculationResult);

// question 5

// function square(number) {
//     return number * number;
// }
// let num = parseFloat(prompt("Enter a number to find its square:"));
// let squaredValue = square(num);
// document.write("The square of " + num + " is: " + squaredValue);

// question 6

// function factorial(n) {
//     if (n === 0 || n === 1) {
//         return 1;
//     } else {
//         return n * factorial(n - 1);
//     }
// }
// let num = parseInt(prompt("Enter a number to find its factorial:"));
// let factorialResult = factorial(num);
// document.write("The factorial of " + num + " is: " + factorialResult);

// question 7

// function countNumbers(start, end) {
//     document.write("Counting from " + start + " to " + end + ":<br>");
//     for (let i = start; i <= end; i++) {
//         document.write(i + "<br>");
//     }
// }
// let startNum = parseInt(prompt("Enter the starting number:"));
// let endNum = parseInt(prompt("Enter the ending number:"));
// countNumbers(startNum, endNum);

// question 8

// function calculateHypotenuse(base, perpendicular) {
//     function calculateSquare(num) {
//         return num * num;
//     }
//     let hypotenuseSquare = calculateSquare(base) + calculateSquare(perpendicular);
//     let hypotenuse = Math.sqrt(hypotenuseSquare);
//     return hypotenuse;
// }
// let base = parseFloat(prompt("Enter the base of the triangle:"));
// let perpendicular = parseFloat(prompt("Enter the perpendicular of the triangle:"));
// let hypotenuseLength = calculateHypotenuse(base, perpendicular);
// document.write("The length of the hypotenuse is: " + hypotenuseLength.toFixed(2));

// question 9

// function calculateArea(width, height) {
//     return width * height;
// }
// let width = parseFloat(prompt("Enter the width of the rectangle:"));
// let height = parseFloat(prompt("Enter the height of the rectangle:"));
// let area = calculateArea(width, height);
// document.write("The area of the rectangle is: " + area);

// question 10

// function checkPalindrome(str) {
//     let cleanedStr = str.replace(/[^A-Za-z0-9]/g, "").toLowerCase();
//     let reversedStr = cleanedStr.split("").reverse().join("");
//     return cleanedStr === reversedStr;
// }
// let userInput = prompt("Enter a string to check if it's a palindrome:");
// if (checkPalindrome(userInput)) {

//     document.write("The string '" + userInput + "' is a palindrome.");
// } else {
//     document.write("The string '" + userInput + "' is not a palindrome.");
// }

// question 11

// function capitalizeFirstLetter(str) {
//     let words = str.split(" ");
//     for (let i = 0; i < words.length; i++) {
//         words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
//     }
//     return words.join(" ");
// }
// let userInput = prompt("Enter a string to capitalize the first letter of each word:");
// let capitalizedString = capitalizeFirstLetter(userInput);
// document.write("Capitalized string: " + capitalizedString);

// question 12

// function findLongestWord(str) {
//     let words = str.split(" ");
//     let longestWord = "";
//     for (let i = 0; i < words.length; i++) {
//         if (words[i].length > longestWord.length) {
//             longestWord = words[i];
//         }
//     }
//     return longestWord;
// }
// let userInput = prompt("Enter a string to find the longest word:");
// let longestWord = findLongestWord(userInput);
// document.write("The longest word in the string is: " + longestWord);

// question 13

// function countOccurrences(str, letter) {
//     let count = 0;
//     for (let i = 0; i < str.length; i++) {
//         if (str.charAt(i).toLowerCase() === letter.toLowerCase()) {
//             count++;
//         }
//     }return count;
// }
// let userInput = prompt("Enter a string:");
// let letterToCount = prompt("Enter a letter to count its occurrences:");
// let occurrences = countOccurrences(userInput, letterToCount);
// document.write("The letter '" + letterToCount + "' occurs " + occurrences + " times in the string.");

// question 14

// function calculateCircumference(radius) {
//     return 2 * Math.PI * radius;
// }
// function calculateArea(radius) {return Math.PI * radius * radius;
// }
// let radius = parseFloat(prompt("Enter the radius of the circle:"));
// let circumference = calculateCircumference(radius);
// let area = calculateArea(radius);
// document.write("The circumference of the circle is: " + circumference.toFixed(2) + "<br>");
// document.write("The area of the circle is: " + area.toFixed(2));

