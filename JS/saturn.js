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
  document.documentElement.style.setProperty("--planet", "#cd5120");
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
      paragraph.innerHTML = `Saturn is the sixth planet from the Sun and the second-largest in the Solar
    System, after Jupiter. It is a gas giant with an average radius of about
    nine and a half times that of Earth. It only has one-eighth the average
    density of Earth.`;
      planetImage.innerHTML = `
        <img src="./assets/planet-saturn.svg" alt="saturn Planet" />
        `;
      wikipediaLink.href = "https://en.wikipedia.org/wiki/Saturn";
    } else if (dataTab === "structure") {
      paragraph.innerHTML = `
        Despite consisting mostly of hydrogen and helium, most of Saturn's mass is
    not in the gas phase, because hydrogen becomes a non-ideal liquid when the
    density is above 0.01 g/cm3, which is reached at a radius containing 99.9%
    of Saturn's mass.`;
      planetImage.innerHTML = `
        <img
            src="./assets/planet-saturn-internal.svg"
            alt="saturn Internal"
          />
        `;
      wikipediaLink.href =
        "https://en.wikipedia.org/wiki/Saturn#Internal_structure";
    } else if (dataTab === "surface") {
      paragraph.innerHTML = `
       The outer atmosphere of Saturn contains 96.3% molecular hydrogen and 3.25%
    helium by volume. The planet's most famous feature is its prominent ring
    system, which is composed mostly of ice particles with a smaller amount of
    rocky debris and dust.`;
      planetImage.innerHTML = `
         <img src="./assets/planet-saturn.svg" alt="saturn Planet" />
          <img
            class="absolute top-35 left-20 h-[79px] w-[65px]"
            src="./assets/geology-saturn.png"
            alt=""
          />
        `;
      wikipediaLink.href = "https://en.wikipedia.org/wiki/Saturn#Atmosphere";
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
