
const dueDateEl = document.getElementById("todo-due-date");
const timeRemainingEl = document.getElementById("todo-time-remaining");
const checkbox = document.getElementById("todo-checkbox");
const title = document.getElementById("todo-title");
const status = document.getElementById("todo-status");
const editBtn = document.getElementById("edit-btn");
const deleteBtn = document.getElementById("delete-btn");





const dueDate = new Date(Date.now() + 1000 * 60 * 60 * 26);



function formatDueDate(date) {
  return "Due " + date.toDateString();
}


dueDateEl.textContent = formatDueDate(dueDate);



function getTimeRemaining() {
  const now = new Date();


  const diff = dueDate - now;


  if (Math.abs(diff) < 60000) {
    return "Due now!";
  }

  
  const minutes = Math.floor(Math.abs(diff) / (1000 * 60));
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

 
  if (diff > 0) {
    if (days > 0) return `Due in ${days} day${days > 1 ? "s" : ""}`;
    if (hours > 0) return `Due in ${hours} hour${hours > 1 ? "s" : ""}`;
    return `Due in ${minutes} minute${minutes > 1 ? "s" : ""}`;
  }

 
  else {
    if (days > 0) return `Overdue by ${days} day${days > 1 ? "s" : ""}`;
    if (hours > 0) return `Overdue by ${hours} hour${hours > 1 ? "s" : ""}`;
    return `Overdue by ${minutes} minute${minutes > 1 ? "s" : ""}`;
  }
}





timeRemainingEl.textContent = getTimeRemaining();


setInterval(() => {
  timeRemainingEl.textContent = getTimeRemaining();
}, 60000);



checkbox.addEventListener("change", () => {

  if (checkbox.checked) {
   
    title.style.textDecoration = "line-through";

   
    status.textContent = "Done";

   
    status.setAttribute("aria-label", "Status: Done");
  } else {
  
    title.style.textDecoration = "none";

  
    status.textContent = "In Progress";

    status.setAttribute("aria-label", "Status: In Progress");
  }
});



editBtn.addEventListener("click", () => {
  console.log("Edit clicked");
});


deleteBtn.addEventListener("click", () => {
  alert("Delete clicked");
});