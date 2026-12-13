let menuBtn = document.getElementById("hapMenu");
let menu = document.getElementById("menu");

if (menuBtn) {
  menuBtn.addEventListener("click", function () {
    menu.classList.toggle("hapur");
  });
}

let slajdet = document.querySelectorAll(".slajd");
let slajdi = 0;

function shfaqSlajdin(nr) {
  if (slajdet.length === 0) {
    return;
  }

  if (nr < 0) {
    nr = slajdet.length - 1;
  }
  if (nr >= slajdet.length) {
    nr = 0;
  }

  slajdi = nr;

  for (let i = 0; i < slajdet.length; i++) {
    slajdet[i].style.display = "none";
  }

  slajdet[slajdi].style.display = "block";
}

let para = document.getElementById("para");
let tjeter = document.getElementById("tjeter");

if (para && tjeter) {
  para.addEventListener("click", function () {
    shfaqSlajdin(slajdi - 1);
  });

  tjeter.addEventListener("click", function () {
    shfaqSlajdin(slajdi + 1);
  });

  shfaqSlajdin(0);
}

let filtrat = document.querySelectorAll(".filter");

function filtro(lloji) {
  let produktet = document.querySelectorAll(".produkt");

  for (let i = 0; i < produktet.length; i++) {
    if (lloji === "tegjitha" || produktet[i].classList.contains(lloji)) {
      produktet[i].style.display = "flex";
    } else {
      produktet[i].style.display = "none";
    }
  }
}

for (let i = 0; i < filtrat.length; i++) {
  filtrat[i].addEventListener("click", function () {
    for (let j = 0; j < filtrat.length; j++) {
      filtrat[j].classList.remove("aktive");
    }
    this.classList.add("aktive");
    filtro(this.getAttribute("data-lloji"));
  });
}

function lidhFjalekalimin(butoniId, fushaId) {
  let butoni = document.getElementById(butoniId);
  let fusha = document.getElementById(fushaId);

  if (!butoni || !fusha) {
    return;
  }

  butoni.addEventListener("click", function () {
    if (fusha.type === "password") {
      fusha.type = "text";
      butoni.textContent = "Fshih";
    } else {
      fusha.type = "password";
      butoni.textContent = "Shfaq";
    }
  });
}

lidhFjalekalimin("shfaq1", "fjalekalimi");
lidhFjalekalimin("shfaq2", "perserit");

let regjistrimi = document.getElementById("formaRegjistrimit");

if (regjistrimi) {
  regjistrimi.addEventListener("submit", function (event) {
    let fjalekalimi = document.getElementById("fjalekalimi").value;
    let perserit = document.getElementById("perserit").value;
    let mesazhi = document.getElementById("mesazhi");

    if (fjalekalimi !== perserit) {
      event.preventDefault();
      mesazhi.textContent = "Fjalëkalimet nuk përputhen.";
      return;
    }

    event.preventDefault();
    mesazhi.textContent = "Regjistrimi u krye. Tani mund të hysh nga faqja Hyr.";
    regjistrimi.reset();
  });
}

let hyrja = document.getElementById("formaHyrjes");

if (hyrja) {
  hyrja.addEventListener("submit", function (event) {
    event.preventDefault();
    document.getElementById("mesazhi").textContent = "Hyrja u krye me sukses.";
  });
}
