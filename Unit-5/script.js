// Loads data from student.json (needs Live Server or GitHub Pages)
function fillList(id, items) {
  const list = document.getElementById(id);
  list.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

fetch("student.json")
  .then((response) => response.json())
  .then((data) => {
    fillList("skillList", data.skills);
    fillList("eduList", data.education);
  })
  .catch(() => console.log("student.json not loaded; showing the HTML content"));
