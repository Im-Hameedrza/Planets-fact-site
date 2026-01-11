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
  document.documentElement.style.setProperty("--planet", "#eda249");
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
Venus is the second planet from the Sun. It is named after the 
  Roman goddess of love and beauty. As the brightest natural object 
  in Earth's night sky after the Moon, Venus can cast shadows and 
  can be, on rare occasions, visible to the naked eye in broad daylight.        `;
      planetImage.innerHTML = `
        <img src="./assets/planet-venus.svg" alt="venus Planet" />
        `;
      wikipediaLink.href = "https://en.wikipedia.org/wiki/Venus";
    } else if (dataTab === "structure") {
      paragraph.innerHTML = `
        The similarity in size and density between Venus and Earth suggests 
  they share a similar internal structure: a core, mantle, and crust. 
  Like that of Earth, Venusian core is most likely at least partially 
  liquid because the two planets have been cooling at about the same rate.`;
      planetImage.innerHTML = `
        <img
            src="./assets/planet-venus-internal.svg"
            alt="venus Internal"
          />
        `;
      wikipediaLink.href =
        "https://en.wikipedia.org/wiki/Venus#Internal_structure";
    } else if (dataTab === "surface") {
      paragraph.innerHTML = `
       Much of the Venusian surface appears to have been shaped by volcanic activity. 
  Venus has several times as many volcanoes as Earth, and it has 167 large 
  volcanoes that are over 100 km (60 mi) across. The only volcanic complex 
  of this size on Earth is the Big Island of Hawaii.
        `;
      planetImage.innerHTML = `
         <img src="./assets/planet-venus.svg" alt="venus Planet" />
          <img
            class="absolute top-18 left-4 h-[79px] w-[65px]"
            src="./assets/geology-venus.png"
            alt=""
          />
        `;
      wikipediaLink.href =
        "https://en.wikipedia.org/wiki/Venus#Surface_geology";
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
