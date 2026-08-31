const el = document.getElementById("innerWord");

const elArr = ["Fits", "Vibes", "Styles", "Looks"];

el.textContent = elArr[0];

let i = 0;

function typewriter(list, element) {
  setInterval(() => {
    i = (i + 1) % list.length;

    element.classList.add("out");

    setTimeout(() => {
      element.textContent = list[i];
      element.classList.remove("out");
    }, 370);
  }, 2800);
}

typewriter(elArr, el);
