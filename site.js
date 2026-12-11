const filters = document.querySelector(".filters");
const projects = document.querySelectorAll("[data-category]");

filters.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;

  const category = button.dataset.filter;
  for (const option of filters.querySelectorAll("button")) {
    option.setAttribute("aria-pressed", String(option === button));
  }

  for (const project of projects) {
    project.hidden = category !== "all" && !project.dataset.category.split(" ").includes(category);
  }
});
filters.hidden = false;

const inquiry = document.querySelector("#inquiry");
inquiry.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(inquiry);
  const subject = encodeURIComponent("Project inquiry");
  const body = encodeURIComponent(
    `${fields.get("message").trim()}\n\n${fields.get("name").trim()}\n${fields.get("email").trim()}`
  );
  window.location.href = `mailto:Designtechcadservices@gmail.com?subject=${subject}&body=${body}`;
});
inquiry.hidden = false;
