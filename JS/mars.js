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
  document.documentElement.style.setProperty("--planet", "#d14c32");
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
Mars is the fourth planet from the Sun and the second-smallest planet 
  in the Solar System, being larger than only Mercury. In English, Mars 
  carries the name of the Roman god of war and is often referred to as 
  the "Red Planet".`;
      planetImage.innerHTML = `
        <img src="./assets/planet-mars.svg" alt="mars Planet" />
        `;
      wikipediaLink.href = "https://en.wikipedia.org/wiki/Mars";
    } else if (dataTab === "structure") {
      paragraph.innerHTML = `
        Like Earth, Mars has differentiated into a dense metallic core overlaid 
  by less dense materials. Scientists initially determined that the core 
  is at least partially liquid. Current models of its interior imply a 
  core consisting primarily of iron and nickel with about 16–17% sulfur.`;
      planetImage.innerHTML = `
        <img
            src="./assets/planet-mars-internal.svg"
            alt="mars Internal"
          />
        `;
      wikipediaLink.href =
        "https://en.wikipedia.org/wiki/Mars#Internal_structure";
    } else if (dataTab === "surface") {
      paragraph.innerHTML = `
       Mars is a terrestrial planet whose surface consists of minerals containing 
  silicon and oxygen, metals, and other elements that typically make up rock. 
  The surface is primarily composed of tholeiitic basalt, although parts are 
  more silica-rich than typical basalt.`;
      planetImage.innerHTML = `
         <img src="./assets/planet-mars.svg" alt="mars Planet" />
          <img
            class="absolute top-18 left-4 h-[79px] w-[65px]"
            src="./assets/geology-mars.png"
            alt=""
          />
        `;
      wikipediaLink.href = "https://en.wikipedia.org/wiki/Mars#Surface_geology";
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
