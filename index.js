const lists = document.querySelectorAll(".list");
const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  card.addEventListener("dragstart", startDragging);
  card.addEventListener("dragend", endDragging);
});

lists.forEach((list) => {
  list.addEventListener("dragover", draggingOver);
  list.addEventListener("dragenter", draggingEnter);
  list.addEventListener("dragleave", draggingLeave);
  list.addEventListener("drop", draggingDrop);
});

function startDragging(e) {
  //this allows the drop location to know whitch element is being moved when you release it
  e.dataTransfer.setData("text/plain", this.id);
}

function endDragging() {
  console.log("Drag ended");
}

function draggingOver(e) {
  //this line is important because by default, browsers dont allow you to drop elements onto other elements
  e.preventDefault();
}

function draggingEnter(e) {
  e.preventDefault();
  this.classList.add("over");
}

function draggingLeave(e) {
  this.classList.remove("over");
}

function draggingDrop(e) {
  const id = e.dataTransfer.getData("text/plain");
  this.appendChild(document.getElementById(id));
  this.classList.remove("over");
}
