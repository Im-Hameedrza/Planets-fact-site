const mercuryHamMenu = document.getElementById("ham-menu");
const mercuryNavMenu = document.getElementById("nav-menu");
const overviewBtn = document.getElementById("overview-btn");
const structureBtn = document.getElementById("structure-btn");
const surfaceBtn = document.getElementById("surface-btn");
const tabs = document.querySelectorAll(".tab");
const paragraph = document.getElementById("paragraph");
const planetImage = document.getElementById("planet-img");
const wikipediaLink = document.getElementById("wikipedia-link");

document.addEventListener("DOMContentLoaded", () => {
  deafultActiveBtn();
  document.documentElement.style.setProperty("--planet", "#1ec1a2");
});

mercuryHamMenu.addEventListener("click", () => {
  mercuryNavMenu.classList.toggle("menu-open");
  mercuryNavMenu.classList.toggle("menu-closed");
  mercuryHamMenu.classList.toggle("opacity-50");
});

function isMobile() {
  return window.matchMedia("(max-width: 767px)").matches;
}
function setActive(activeBtn) {
  tabs.forEach((btn) => {
    if (isMobile()) {
      btn.classList.toggle("btn-m-active", btn === activeBtn);
      btn.classList.toggle("btn-m-nactive", btn !== activeBtn);
    } else {
      btn.classList.toggle("btn-active", btn === activeBtn);
      btn.classList.toggle("btn-nactive", btn !== activeBtn);
    }
  });
}

tabs.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    setActive(btn);
    const dataTab = e.currentTarget.dataset.tab;

    if (dataTab === "overview") {
      paragraph.innerHTML = `
Uranus is the seventh planet from the Sun. Its name is a reference to the 
  Greek god of the sky, Uranus according to Greek mythology, was the great-grandfather 
  of Ares. It has the third-largest planetary radius and fourth-largest planetary 
  mass in the Solar System.`;
      planetImage.innerHTML = `
        <img src="./assets/planet-uranus.svg" alt="uranus Planet" />
        `;
      wikipediaLink.href = "https://en.wikipedia.org/wiki/Uranus";
    } else if (dataTab === "structure") {
      paragraph.innerHTML = `
        The standard model of Uranus's structure is that it consists of three layers: a 
  rocky (silicate/iron–nickel) core in the centre, an icy mantle in the middle and 
  an outer gaseous hydrogen/helium envelope. The core is relatively small, with a 
  mass of only 0.55 Earth masses.`;
      planetImage.innerHTML = `
        <img
            src="./assets/planet-uranus-internal.svg"
            alt="uranus Internal"
          />
        `;
      wikipediaLink.href =
        "https://en.wikipedia.org/wiki/Uranus#Internal_structure";
    } else if (dataTab === "surface") {
      paragraph.innerHTML = `
      The composition of Uranus's atmosphere is different from its bulk, consisting mainly 
  of molecular hydrogen and helium. The helium molar fraction, i.e. the number of 
  helium atoms per molecule of gas, is 0.15±0.03 in the upper troposphere.
        `;
      planetImage.innerHTML = `
         <img src="./assets/planet-uranus.svg" alt="uranus Planet" />
          <img
            class="absolute top-18 left-4 h-[79px] w-[65px]"
            src="./assets/geology-uranus.png"
            alt=""
          />
        `;
      wikipediaLink.href = "https://en.wikipedia.org/wiki/Uranus#Atmosphere ";
    }
  });
});

function deafultActiveBtn() {
  if (isMobile()) {
    overviewBtn.classList.add("btn-m-active");
    surfaceBtn.classList.add("btn-m-nactive");
    structureBtn.classList.add("btn-m-nactive");
  } else {
    overviewBtn.classList.add("btn-active");
    surfaceBtn.classList.add("btn-nactive");
    structureBtn.classList.add("btn-nactive");
  }
}
