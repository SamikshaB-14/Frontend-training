// selecting the element with id "demo" and changing the inner html content
document.getElementById("demo").innerHTML = "Hello Gammastack!";

// select the element with id demo1, and styling it with red color
const myElement1 = document.getElementById("demo1");
myElement1.style.color = "red";

// directly selecting the element with id demo2 and changing the text color to green.
document.getElementById("demo2").style.color = "green";

// selecting elements with class name
const boxes = document.getElementsByClassName("box");
boxes[0].textContent = "The first box";

// selecting elements with tag name
const paragraph = document.getElementsByTagName("p");
paragraph[1].style.fontWeight = "bold";

// Using querySelector to select the first <span> inside any element with class "container"
document.querySelector(".container span").style.color = "blue";

// using querySelectorAll with the class box and looping through box background and styling with grey color. 
const allBoxes = document.querySelectorAll(".box");
allBoxes.forEach(el => el.style.background = "#eee");