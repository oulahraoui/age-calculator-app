const currentDate = new Date();
const today = currentDate.getDate();
const currentYear = currentDate.getFullYear();
const currentMonth = currentDate.getMonth() + 1;

const yResult = document.getElementById("y");
const mResult = document.getElementById("m");
const dResult = document.getElementById("d");

const form = document.getElementById("form");

// ================= AGE FUNCTION =================
function getAge(day, month, year) {
  let y = currentYear - year;
  let m = currentMonth - month;
  let d = today - day;

  if (m < 0 || (m === 0 && d < 0)) {
    y--;
    m += 12;
  }

  if (d < 0) {
    let daysInLastMonth = new Date(currentYear, currentMonth - 1, 0).getDate();
    d += daysInLastMonth;
    m--;
  }

  yResult.textContent = y;
  mResult.textContent = m;
  dResult.textContent = d;
}

// ================= FORM HANDLER =================
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const dayInput = form.elements["day"];
  const monthInput = form.elements["month"];
  const yearInput = form.elements["year"];

  const day = +dayInput.value;
  const month = +monthInput.value;
  const year = +yearInput.value;

  let isValid = true;

  // ================= HELPERS =================
  function showError(input, msg) {
    resetError(input);

    const label = input.previousElementSibling;
    if (label) label.style.color = "red";

    const error = document.createElement("span");
    error.className = "error";
    error.innerText = msg;
    input.after(error);

    input.style.borderColor = "red";
  }

  function resetError(input) {
    const label = input.previousElementSibling;
    if (label) label.style.color = "";

    input.style.borderColor = "";

    const err = input.nextElementSibling;
    if (err?.classList.contains("error")) err.remove();
  }

  // ================= VALIDATION =================

  // YEAR
  if (!yearInput.value.trim()) {
    showError(yearInput, "This field is required");
    isValid = false;
  } else if (year > currentYear || year <= 0) {
    showError(yearInput, "Must be in the past");
    isValid = false;
  } else resetError(yearInput);

  // MONTH
  if (!monthInput.value.trim()) {
    showError(monthInput, "This field is required");
    isValid = false;
  } else if (month < 1 || month > 12) {
    showError(monthInput, "Must be a valid month");
    isValid = false;
  } else resetError(monthInput);

  // DAY
  if (!dayInput.value.trim()) {
    showError(dayInput, "This field is required");
    isValid = false;
  } else {
    let maxDays = new Date(year, month, 0).getDate();
    if (day < 1 || day > maxDays) {
      showError(dayInput, "Must be a valid day");
      isValid = false;
    } else resetError(dayInput);
  }

  // ================= FINAL =================
  if (isValid) {
    getAge(day, month, year);
  }
});
