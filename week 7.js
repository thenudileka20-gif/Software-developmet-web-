// let student = {
//     "name":"Thenuki",
//     "age": 17,
//     "subjects":['SSP',"SD","webdev"]
// };

// console.log (student.subjects[0]);
// let students2=JSON.stringify(student);
// console.log(students2);
// let students3=JSON.parse(students2);
// console.log(students3.name);

// let settings={
//     theme:"dark",
//     fontSize:"16px"
// };

// localStorage.setItem("userSettings",
//     JSON.stringify(settings)
// );

// let saved =
// localStorage.getItem("userSettings");
// console.log(JSON.parse(saved));


const form = document.getElementById("foodForm");
const input = document.getElementById("foodInput");
const list = document.getElementById("foodList");

form.addEventListener("submit", function (e) {
  e.preventDefault(); 

  let food = input.value.trim();
  if (food === "") return;
  let foods = JSON.parse(localStorage.getItem("foods")) || [];
  foods.push(food);

  
  localStorage.setItem("foods", JSON.stringify(foods));

  
  displayFoods(foods);

  
  input.value = "";
});

function loadFoods() {
  let foods = JSON.parse(localStorage.getItem("foods")) || [];
  displayFoods(foods);
}

function displayFoods(foods) {
  list.innerHTML = ""; // clear list
  foods.forEach((food, index) => {
    let li = document.createElement("li");
    li.textContent = food;
    list.appendChild(li);
  });
}