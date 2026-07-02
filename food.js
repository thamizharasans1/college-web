function getFood() {
    return "Pizza";
}
let food = getFood();
let message = `I love ${food}!`;
function displayMessage() {
    console.log(message);
}
displayMessage(); 
let food2 = document.getElementById("food2").value;
let message2 = `I also love ${food2}!`; 
console.log(message2);
