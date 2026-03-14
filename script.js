const quiz = [

{
question:"What does HTML stand for?",
options:[
"Hyper Text Markup Language",
"High Text Machine Language",
"Hyper Tool Multi Language",
"Hyperlink Text Management"
],
answer:"Hyper Text Markup Language"
},

{
question:"Which language is used for styling web pages?",
options:[
"HTML",
"JQuery",
"CSS",
"Python"
],
answer:"CSS"
},

{
question:"Which language is used for web interactivity?",
options:[
"Java",
"JavaScript",
"C++",
"Python"
],
answer:"JavaScript"
}

];

let currentQuestion=0;
let score=0;

function loadQuestion(){

let q=quiz[currentQuestion];

document.getElementById("question").innerText=q.question;

let options=document.getElementsByClassName("option");

for(let i=0;i<options.length;i++){

options[i].innerText=q.options[i];

options[i].style.background="#444";

}

}

function checkAnswer(button){

let answer=quiz[currentQuestion].answer;

if(button.innerText===answer){

button.style.background="green";

score++;

}else{

button.style.background="red";

}

}

function nextQuestion(){

currentQuestion++;

if(currentQuestion<quiz.length){

loadQuestion();

}else{

document.getElementById("question").innerText="Quiz Finished";

document.querySelector(".options").style.display="none";

document.getElementById("next").style.display="none";

document.getElementById("score").innerText="Your Score: "+score;

}

}

loadQuestion();