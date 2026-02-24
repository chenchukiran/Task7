// task1
// alert("Clock Started");
    
// // Create clock element
// const clock = document.createElement("h1");
// document.body.appendChild(clock);

// function showTime() {
//     const now = new Date();
//     let h = now.getHours();
//     let m = now.getMinutes();
//     let s = now.getSeconds();
//     let Time = h >= 12 ? "PM" : "AM";
//     h = h % 12 || 12;

//     const timeString =
//         String(h).padStart(2, "0") + " : " +
//         String(m).padStart(2, "0") + " : " +
//         String(s).padStart(2, "0") + " " + Time;

//     clock.textContent = timeString;

//     // Print to console
//     console.log(timeString);
// }

// // Run immediately
// showTime();

// // Update every second
// let id = setInterval(showTime, 1000);

// // Stop after 10 seconds
// setTimeout(function () {
//     clearInterval(id);
//     alert("Clock Stopped");
//     console.log("Clock Stopped");
// }, 10000);

// Task2

// Ask user for birth details
// let year = parseInt(prompt("Enter birth year (YYYY):"));
// let month = parseInt(prompt("Enter birth month (1-12):"));
// let day = parseInt(prompt("Enter birth day (1-31):"));

// // Birth date
// let birth = new Date(year, month - 1, day); // month is 0-based
// let today = new Date();

// // Calculate differences
// let ageYear = today.getFullYear() - birth.getFullYear();
// let ageMonth = today.getMonth() - birth.getMonth();
// let ageDay = today.getDate() - birth.getDate();

// // Adjust if days are negative
// if (ageDay < 0) {
//     ageMonth -= 1;
//     let prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
//     ageDay += prevMonth.getDate();
// }

// // Adjust if months are negative
// if (ageMonth < 0) {
//     ageYear -= 1;
//     ageMonth += 12;
// }

// // Show result
// alert(`You are ${ageYear} years, ${ageMonth} months and ${ageDay} days old.`);
// console.log(`You are ${ageYear} years, ${ageMonth} months and ${ageDay} days old.`);

// Task3

// console.log("Start");
// setTimeout(() => { console.log("Middle"); }, 0);
// console.log("End");
// the call stack is empty, so the Event Loop picks tasks from the Task Queue.
 
// Task4

// let counter = 10; // start from 10

// const intervalId = setInterval(() => {
//   console.log(counter); // show current number
//   counter--; // decrease counter by 1

//   if (counter < 0) {
//     clearInterval(intervalId); // stop the interval
//     console.log("Time Up!");   // show message
//   }
// }, 1000); // run every 1000 milliseconds (1 second)

// Task5
// function checkResult(marks) {
//   return new Promise((resolve, reject) => {
//     if (marks >= 35) {
//       resolve("Pass");  // marks are enough → resolve
//     } else {
//       reject("Fail");   // marks too low → reject
//     }
//   });
// }
// checkResult(70)   // change marks to test
//   .then(result => {
//     console.log("Result:", result);  // runs if resolved
//   })
//   .catch(error => {
//     console.log("Result:", error);   // runs if rejected
//   })
//   .finally(() => {
//     console.log("Check completed!"); // always runs
//   });

// Task6
// function step1() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       console.log("Step 1 Completed");
//       resolve();
//     }, 5000); // simulate async work
//   });
// }

// function step2() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       console.log("Step 2 Completed");
//       resolve();
//     }, 5000);
//   });
// }

// function step3() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       console.log("Step 3 Completed");
//       resolve();
//     }, 5000);
//   });
// }

// // Execute sequentially using Promise chaining
// step1()
//   .then(() => step2())
//   .then(() => step3())
//   .then(() => {
//     console.log("All Steps Done");
//   })
//   .catch((error) => {
//     console.error("Error:", error);
//   });

// Task7
// fetch("https://fakestoreapi.com/products")
//   .then(response => response.json())
//   .then(products => {
//     // Print all product titles
//     console.log("Product Titles:");
//     products.forEach(product => {
//       console.log(product.title);
//     });

//     // Print total product count
//     console.log("\nTotal Products:", products.length);

//     // Print first product price
//     if (products.length > 0) {
//       console.log("First Product Price:", products[0].price);
//     }
//   })
//   .catch(error => {
//     console.error("Error fetching products:", error);
//   });

// Task8
// fetch("https://fakestoreapi.com/products")
//   .then(response => response.json())
//   .then(products => {
//     // Filter products with price > 500
//     const expensiveProducts = products.filter(product => product.price > 500);

//     // Map to only title and price
//     const result = expensiveProducts.map(product => ({
//       title: product.title,
//       price: product.price
//     }));

//     // Print results
//     console.log("Expensive Products (Price > 500):");
//     result.forEach(product => {
//       console.log(`Title: ${product.title}, Price: ${product.price}`);
//     });
//   })
//   .catch(error => {
//     console.error("Error fetching products:", error);
//   });

//Task9
// fetch("https://fakestoreapi.com/Product") // intentionally wrong URL
//   .then(response => {
//     if (!response.ok) {
//       // If response is not OK (404, 500, etc.)
//       throw new Error("Network response was not ok");
//     }
//     return response.json();
//   })
//   .then(products => {
//     console.log("Products loaded successfully:", products);
//   })
//   .catch(error => {
//     // Custom error message
//     console.error("Failed to load products. Please try again");
//   });

//Task10

// document.addEventListener("DOMContentLoaded", function () {

//   const loading = document.getElementById("loading");
//   const error = document.getElementById("error");
//   const list = document.getElementById("product-list");
//   const total = document.getElementById("total-count");

//   loading.innerText = "Loading...";

// });