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
  document.documentElement.style.setProperty("--planet", "#6d2ed5");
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
Third planet from the Sun and the only known planet to harbor life. About 29.2% of Earth's surface is land with remaining 70.8% is covered with water. Earth's distance from the Sun, physical properties and geological history have allowed life to evolve and thrive.
        `;
      planetImage.innerHTML = `
        <img src="./assets/planet-earth.svg" alt="Earth Planet" />
        `;
      wikipediaLink.href = "https://en.wikipedia.org/wiki/Earth";
    } else if (dataTab === "structure") {
      paragraph.innerHTML = `
        Earth's interior, like that of the other terrestrial planets, is divided
    into layers by their chemical or physical (rheological) properties. The
    outer layer is a chemically distinct silicate solid crust, which is
    underlain by a highly viscous solid mantle.`;
      planetImage.innerHTML = `
        <img
            src="./assets/planet-earth-internal.svg"
            alt="earth Internal"
          />
        `;
      wikipediaLink.href =
        "https://en.wikipedia.org/wiki/Earth#Internal_structure";
    } else if (dataTab === "surface") {
      paragraph.innerHTML = `
       The total surface area of Earth is about 510 million km2. The continental
    crust consists of lower density material such as the igneous rocks granite
    and andesite. Less common is basalt, a denser volcanic rock that is the
    primary constituent of the ocean floors.
        `;
      planetImage.innerHTML = `
         <img src="./assets/planet-earth.svg" alt="earth Planet" />
          <img
            class="absolute top-18 left-4 h-[79px] w-[65px]"
            src="./assets/geology-earth.png"
            alt=""
          />
        `;
      wikipediaLink.href = "https://en.wikipedia.org/wiki/Earth#Surface";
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
