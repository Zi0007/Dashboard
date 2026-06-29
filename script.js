/* ============================================
   DASHBOARD PESSOAL
============================================ */

const expenseName = document.getElementById("expenseName");
const expenseValue = document.getElementById("expenseValue");
const expenseList = document.getElementById("expenseList");
const expenseTotal = document.getElementById("expenseTotal");

const foodName = document.getElementById("foodName");
const foodCalories = document.getElementById("foodCalories");
const foodList = document.getElementById("foodList");
const calorieCurrent = document.getElementById("calorieCurrent");
const calorieBar = document.getElementById("calorieBar");

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let foods = JSON.parse(localStorage.getItem("foods")) || [];
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const calorieGoal = 2500;

/* ============================================
   DATA
============================================ */

function updateDate(){

const today = new Date();

document.getElementById("date").innerHTML =
today.toLocaleDateString("pt-BR",{

weekday:"long",
day:"numeric",
month:"long",
year:"numeric"

});

}

updateDate();

/* ============================================
   RELÓGIO
============================================ */

function updateClock(){

const now = new Date();

document.getElementById("clock").innerHTML =
now.toLocaleTimeString("pt-BR",{

hour:"2-digit",
minute:"2-digit"

});

}

setInterval(updateClock,1000);

updateClock();

/* ============================================
   GASTOS
============================================ */

function addExpense(){

const name = expenseName.value.trim();
const value = Number(expenseValue.value);

if(name==="" || value<=0){

return;

}

expenses.push({

name,
value,
date:new Date().toDateString()

});

localStorage.setItem("expenses",JSON.stringify(expenses));

expenseName.value="";
expenseValue.value="";

renderExpenses();

}

function renderExpenses(){

expenseList.innerHTML="";

let total=0;

expenses.forEach(expense=>{

const li=document.createElement("li");

li.innerHTML=
`
<span>${expense.name}</span>
<strong>R$ ${expense.value.toFixed(2)}</strong>
`;

expenseList.appendChild(li);

total+=expense.value;

});

expenseTotal.innerHTML="R$ "+total.toFixed(2);

document.getElementById("statExpense").innerHTML=
"R$ "+total.toFixed(2);

updateChart();

}

/* ============================================
   CALORIAS
============================================ */

function addCalories(){

const name=foodName.value.trim();
const calories=Number(foodCalories.value);

if(name==="" || calories<=0){

return;

}

foods.push({

name,
calories

});

localStorage.setItem("foods",JSON.stringify(foods));

foodName.value="";
foodCalories.value="";

renderCalories();

}

function renderCalories(){

foodList.innerHTML="";

let total=0;

foods.forEach(food=>{

const li=document.createElement("li");

li.innerHTML=
`
<span>${food.name}</span>
<strong>${food.calories} kcal</strong>
`;

foodList.appendChild(li);

total+=food.calories;

});

calorieCurrent.innerHTML=total;

document.getElementById("statCalories").innerHTML=total;

const percent=Math.min((total/calorieGoal)*100,100);

calorieBar.style.width=percent+"%";

if(percent<60){

calorieBar.style.background="#22c55e";

}else if(percent<90){

calorieBar.style.background="#facc15";

}else{

calorieBar.style.background="#ef4444";

}

}

/* ============================================
   CHECKLIST
============================================ */

function addTask(){

const name=taskInput.value.trim();

if(name==="") return;

tasks.push({

name,
done:false

});

localStorage.setItem("tasks",JSON.stringify(tasks));

taskInput.value="";

renderTasks();

}

function toggleTask(index){

tasks[index].done=!tasks[index].done;

localStorage.setItem("tasks",JSON.stringify(tasks));

renderTasks();

}

function renderTasks(){

taskList.innerHTML="";

let completed=0;

tasks.forEach((task,index)=>{

if(task.done){

completed++;

}

const li=document.createElement("li");

li.innerHTML=
`
<span class="${task.done?"taskDone":""}">
${task.name}
</span>

<input
type="checkbox"
${task.done?"checked":""}
onclick="toggleTask(${index})">
`;

taskList.appendChild(li);

});

document.getElementById("statTasks").innerHTML=
completed+"/"+tasks.length;

const productivity=
tasks.length===0
?0
:Math.round((completed/tasks.length)*100);

document.getElementById("statProductivity").innerHTML=
productivity+"%";

}

/* ============================================
   CHART
============================================ */

let chart;

function updateChart(){

const week=[0,0,0,0,0,0,0];

expenses.forEach(expense=>{

const day=new Date(expense.date).getDay();

week[day]+=expense.value;

});

const ctx=document.getElementById("expenseChart");

if(chart){

chart.destroy();

}

chart=new Chart(ctx,{

type:"line",

data:{

labels:[
"Dom",
"Seg",
"Ter",
"Qua",
"Qui",
"Sex",
"Sáb"
],

datasets:[{

label:"Gastos",

data:week,

fill:true,

borderWidth:3,

tension:.4,

backgroundColor:"rgba(59,130,246,.15)",

borderColor:"#2563eb"

}]

},

options:{

responsive:true,

plugins:{

legend:{
display:false
}

}

}

});

}

/* ============================================
   INICIALIZAÇÃO
============================================ */

renderExpenses();

renderCalories();

renderTasks();