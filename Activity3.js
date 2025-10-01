// Test Data 1
// Instructions
// Part 1 – Basic Challenge
// Calculate the average score for each team using the test data below:
// Test Data 1:
// Dolphins: 96, 108, 89
// Koalas: 88, 91, 110
// Compare the average scores to determine the winner.
// The team with the highest average score wins the trophy.
// If both teams have the same average score, it’s a draw.
// Print the result to the console:
// "Dolphins win the trophy 🏆"
// "Koalas win the trophy 🏆"
// "Both teams win the trophy 🏆"
// Part 2
// Add the rule that a team only wins if:
// It has a higher score than the other team, and
// Has an average score of at least 100 points.
// If neither team meets the criteria, print:
// "No team wins the trophy 😢"
// Use the following data for Part 2:
// Dolphins: 97, 112, 101
// Koalas: 109, 95, 123
// Part 3
// The minimum score requirement (100 points) also applies to a draw.
// A draw only happens when both teams have the same average score and both have at least 100 points.
// Otherwise, "No team wins the trophy 😢".
// Use the following data for Part 3:
// Test Data Bonus 2:
// Dolphins: 97, 112, 101
// Koalas: 109, 95, 106
//  Tips:
// Use variables to store average scores.
// Use if, else if, and else statements to compare.
// Use logical operators (&&, ||) where needed.
// Try changing the scores to test different outcomes.




const dolphinsScores1 = (96 + 108 + 89) / 3;
const koalasScores1 = (88 + 91 + 110) / 3;

console.log("Dolphins average:", dolphinsScores1);
console.log("Koalas average:", koalasScores1);

if (dolphinsScores1 > koalasScores1) {
  console.log("Dolphins win the trophy 🏆");
} else if (koalasScores1 > dolphinsScores1) {
  console.log("Koalas win the trophy 🏆");
} else {
  console.log("Both teams win the trophy 🏆");
}

// Test Data 2
const dolphinsScores2 = (97 + 112 + 101) / 3;
const koalasScores2 = (109 + 95 + 123) / 3;

console.log("Dolphins average:", dolphinsScores2);
console.log("Koalas average:", koalasScores2);

if (dolphinsScores2 > koalasScores2 && dolphinsScores2 >= 100) {
  console.log("Dolphins win the trophy 🏆");
} else if (koalasScores2 > dolphinsScores2 && koalasScores2 >= 100) {
  console.log("Koalas win the trophy 🏆");
} else {
  console.log("No team wins the trophy 😢");
}

// Test Data Bonus 2
const dolphinsScores3 = (97 + 112 + 101) / 3;
const koalasScores3 = (109 + 95 + 106) / 3;

console.log("Dolphins average:", dolphinsScores3);
console.log("Koalas average:", koalasScores3);

if (dolphinsScores3 > koalasScores3 && dolphinsScores3 >= 100) {
  console.log("Dolphins win the trophy 🏆");
} else if (koalasScores3 > dolphinsScores3 && koalasScores3 >= 100) {
  console.log("Koalas win the trophy 🏆");
} else if (dolphinsScores3 === koalasScores3 && dolphinsScores3 >= 100 && koalasScores3 >= 100) {
  console.log("Both teams win the trophy 🏆");
} else {
  console.log("No team wins the trophy 😢");
}
