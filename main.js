document.getElementById("btn").addEventListener("click", function (e) {
  e.preventDefault();

  let day = document.querySelector('select[name="day"]').value;
  let month = document.querySelector('select[name="month"]').value;
  let year = document.querySelector('input[name="year"]').value;
  let result = document.getElementById("born");

  if (day === "select" || month === "select" || year.trim() === "") {
    result.textContent = "Iltimos, barcha maydonlarni to‘ldiring!";
    result.style.color = "red";
    return;
  }

  let oyNomi;
  switch (month) {
    case "1": oyNomi = "Yanvar"; break;
    case "2": oyNomi = "Fevral"; break;
    case "3": oyNomi = "Mart"; break;
    case "4": oyNomi = "Aprel"; break;
    case "5": oyNomi = "May"; break;
    case "6": oyNomi = "Iyun"; break;
    case "7": oyNomi = "Iyul"; break;
    case "8": oyNomi = "Avgust"; break;
    case "9": oyNomi = "Sentyabr"; break;
    case "10": oyNomi = "Oktyabr"; break;
    case "11": oyNomi = "Noyabr"; break;
    case "12": oyNomi = "Dekabr"; break;
    default: oyNomi = "Noma'lum";
  }

  if (oyNomi == "Fevral" && (day == 30 || day == 31)) {
    let age = 0
    result.style.color = "#333";
    result.textContent = `oyning bunday kuni mavjud emas`;
  } else {
    let age1 = 2025 - year
    result.style.color = "#333";
    result.textContent = `${year}-yilda ${oyNomi} oyining ${day}-sanasida tug‘ilgansiz. Yoshingiz: ${age1} `;
  }


});
