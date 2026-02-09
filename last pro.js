let students = [];
const nameInput = document.getElementById("studentName"),
      subject = document.getElementById("subject"),
      marks = document.getElementById("marks"),
      addBtn = document.getElementById("addBtn"),
      avgBtn = document.getElementById("averageBtn"),
      message = document.getElementById("message"),
      list = document.getElementById("studentList"),
      warning = document.getElementById("nameWarning"),
      count = document.getElementById("count");
// EVENT: Name Input Validation
nameInput.addEventListener("input", function () {
  const clean = this.value.replace(/[^A-Za-z\s]/g, "");
  warning.style.display = this.value !== clean ? "block" : "none";
  this.value = clean;
});
// EVENT Add Button (Click)
addBtn.addEventListener("click", function () {

  if (!nameInput.value || !subject.value || !marks.value)
    return message.innerHTML = "Fill the blank spaces";

  if (!/^[A-Za-z\s]+$/.test(nameInput.value))
    return message.innerHTML = "only you can use letters";

  if (marks.value < 0 || marks.value > 100)
    return message.innerHTML = "Marks must be 0-100";

  students.push({
    name: nameInput.value,
    subject: subject.value,
    marks: +marks.value
  });

  list.innerHTML += `<li>${nameInput.value} - ${subject.value} - ${marks.value}</li>`;
  count.textContent = students.length;
  message.innerHTML = "Student added successfully";

  nameInput.value = subject.value = marks.value = "";
  warning.style.display = "none";
});


// EVENT Average Button (Click)
avgBtn.addEventListener("click", function () {

  if (!students.length)
    return message.innerHTML = "No students";

  const avg = students.reduce((s, x) => s + x.marks, 0) / students.length;
  message.innerHTML = "Average: " + avg.toFixed(2);
});
