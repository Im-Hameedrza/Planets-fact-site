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
  document.documentElement.style.setProperty("--planet", "#2d68f0");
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
Neptune is the eighth and farthest-known Solar planet from the Sun. In the
    Solar System, it is the fourth-largest planet by diameter, the
    third-most-massive planet, and the densest giant planet. It is 17 times the
    mass of Earth, more massive than its near-twin Uranus.`;
      planetImage.innerHTML = `
        <img src="./assets/planet-neptune.svg" alt="neptune Planet" />
        `;
      wikipediaLink.href = "https://en.wikipedia.org/wiki/Neptune ";
    } else if (dataTab === "structure") {
      paragraph.innerHTML = `
        Neptune's internal structure resembles that of Uranus. Its atmosphere forms
    about 5% to 10% of its mass and extends perhaps 10% to 20% of the way
    towards the core. Increasing concentrations of methane, ammonia and water
    are found in the lower regions.`;
      planetImage.innerHTML = `
        <img
            src="./assets/planet-neptune-internal.svg"
            alt="neptune Internal"
          />
        `;
      wikipediaLink.href =
        "https://en.wikipedia.org/wiki/Neptune#Internal_structure";
    } else if (dataTab === "surface") {
      paragraph.innerHTML = ` Neptune's atmosphere is 80% hydrogen and 19% helium. A trace amount of
    methane is also present. Prominent absorption bands of methane exist at
    wavelengths above 600 nm, in the red and infrared portion of the spectrum.
        `;
      planetImage.innerHTML = `
         <img src="./assets/planet-neptune.svg" alt="neptune Planet" />
          <img
            class="absolute top-18 left-4 h-[79px] w-[65px]"
            src="./assets/geology-neptune.png"
            alt=""
          />
        `;
      wikipediaLink.href = "https://en.wikipedia.org/wiki/Neptune#Atmosphere ";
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
