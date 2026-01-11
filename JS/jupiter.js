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
  document.documentElement.style.setProperty("--planet", "#d83a34");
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
Jupiter is the fifth planet from the Sun and the largest in the Solar System. 
  It is a gas giant with a mass two and a half times that of all the other 
  planets in the Solar System combined, but less than one-thousandth the mass 
  of the Sun.`;
      planetImage.innerHTML = `
        <img src="./assets/planet-jupiter.svg" alt="jupiter Planet" />
        `;
      wikipediaLink.href = "https://en.wikipedia.org/wiki/Jupiter";
    } else if (dataTab === "structure") {
      paragraph.innerHTML = `
        When the Juno arrived in 2016, it found that Jupiter has a very diffuse core 
  that mixes into its mantle. A possible cause is an impact from a planet of 
  about ten Earth masses a few million years after Jupiter's formation, which 
  would have disrupted an originally solid Jovian core.`;
      planetImage.innerHTML = `
        <img
            src="./assets/planet-jupiter-internal.svg"
            alt="jupiter Internal"
          />
        `;
      wikipediaLink.href =
        "https://en.wikipedia.org/wiki/Jupiter#Internal_structure";
    } else if (dataTab === "surface") {
      paragraph.innerHTML = `
       The best known feature of Jupiter is the Great Red Spot, a persistent 
  anticyclonic storm located 22° south of the equator. It is known to have 
  existed since at least 1831, and possibly since 1665.`;
      planetImage.innerHTML = `
         <img src="./assets/planet-jupiter.svg" alt="jupiter Planet" />
          <img
            class="absolute top-18 left-4 h-[79px] w-[65px]"
            src="./assets/geology-jupiter.png"
            alt=""
          />
        `;
      wikipediaLink.href =
        "https://en.wikipedia.org/wiki/Jupiter#Great_Red_Spot_and_other_vortices";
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
