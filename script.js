
let name = "Assefa";  
let age = 21;

if(age >= 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}


document.getElementById("greet").textContent = "Hello " + name;



function add(a,b){
  return a+b;
}





function toggleText(){
  let p = document.getElementById("greet");
  if(p.textContent.includes("Hello")){
    p.textContent = "Text toggled!";
  } else {
    p.textContent = "Hello " + name;
  }
}


for(let i=1;i<=5;i++){
  console.log("Number "+i);
}


let j=1;
while(j<=3){
  console.log("While loop "+j);
  j++;
}



document.getElementById("btn1").addEventListener("click", function(){
  alert("Button 1 clicked");  
});

document.getElementById("btn2").addEventListener("click", toggleText);


let myList = document.getElementById("myList");
let fruits = ["Apple","Banana","Cherry"];
fruits.forEach(function(f){
  let li = document.createElement("li");
  li.textContent = f;
  myList.appendChild(li);
});
