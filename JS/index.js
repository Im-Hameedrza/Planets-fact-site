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
  document.documentElement.style.setProperty("--planet", "#419ebb");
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
         Mercury is the smallest planet in the Solar System and the closest
            to the Sun. Its orbit around the Sun takes 87.97 Earth days, the
            shortest of all the Sun's planets. Mercury is one of four
            terrestrial planets in the Solar System, and is a rocky body like
            Earth.
        `;
      planetImage.innerHTML = `
        <img src="./assets/planet-mercury.svg" alt="Mercury Planet" />
        `;
      wikipediaLink.href = "https://en.wikipedia.org/wiki/Mercury_(planet)";
    } else if (dataTab === "structure") {
      paragraph.innerHTML = `
        Mercury appears to have a solid silicate crust and mantle overlying a 
  solid, iron sulfide outer core layer, a deeper liquid core layer, and 
  a solid inner core. The planet's density is the second highest in the 
  Solar System at 5.427 g/cm3 , only slightly less than Earth's density.
        `;
      planetImage.innerHTML = `
        <img
            src="./assets/planet-mercury-internal.svg"
            alt="Mercury Internal"
          />
        `;
      wikipediaLink.href =
        "https://en.wikipedia.org/wiki/Mercury_(planet)#Internal_structure";
    } else if (dataTab === "surface") {
      paragraph.innerHTML = `
        Mercury's surface is similar in appearance to that of the Moon, showing 
  extensive mare-like plains and heavy cratering, indicating that it has 
  been geologically inactive for billions of years. It is more heterogeneous 
  than either Mars's or the Moon’s.
        `;
      planetImage.innerHTML = `
         <img src="./assets/planet-mercury.svg" alt="Mercury Planet" />
          <img
            class="absolute top-18 left-4 h-[79px] w-[65px]"
            src="./assets/geology-mercury.png"
            alt=""
          />
        `;
      wikipediaLink.href =
        "https://en.wikipedia.org/wiki/Mercury_(planet)#Surface_geology";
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
