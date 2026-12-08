const provinces = [
  {
    id: "papua-barat-daya",
    name: "Papua Barat Daya",
    subtitle: "baratDayaSubtitle",
    sourceColor: "#1ee7b8",
    color: "#c39b56",
    landingUrl: "https://www.papuaheritage.com/papua-barat-daya",
    intro: "",
    groups: []
  },
  {
    id: "papua-barat",
    name: "Papua Barat",
    subtitle: "baratSubtitle",
    sourceColor: "#a7c20f",
    color: "#8a8061",
    landingUrl: "https://www.papuaheritage.com/papua-barat",
    intro: "",
    groups: []
  },
  {
    id: "papua-tengah",
    name: "Papua Tengah",
    subtitle: "tengahSubtitle",
    sourceColor: "#10aeb1",
    color: "#9a6655",
    landingUrl: "https://www.papuaheritage.com/papua-tengah",
    intro: "tengahIntro",
    groups: [
      { id: "nabire", title: "Nabire", note: "onProvince", url: "https://www.papuaheritage.com/papua-tengah" },
      { id: "paniai-dogiyai-deiyai", title: "Paniai / Dogiyai / Deiyai", note: "regencies", url: "https://www.papuaheritage.com/papua-tengah/paniai-dogiyai-deiyai" },
      { id: "intan-jaya-puncak-puncak-jaya", title: "Intan Jaya / Puncak / Puncak Jaya", note: "regencies", url: "https://www.papuaheritage.com/papua-tengah/intan-jaya-puncak-puncak-jaya" },
      { id: "mimika", title: "Mimika", note: "regency", url: "https://www.papuaheritage.com/papua-tengah/mimika" }
    ]
  },
  {
    id: "papua",
    name: "Papua",
    subtitle: "papuaSubtitle",
    sourceColor: "#9672c9",
    color: "#647f7b",
    landingUrl: "https://www.papuaheritage.com/papua-provinsi",
    intro: "papuaIntro",
    groups: [
      { id: "waropen-yapen-biak-numfor", title: "Waropen / Yapen / Biak-Numfor", note: "regencies", url: "https://www.papuaheritage.com/papua-provinsi/waropen-yapen-biak-numfor" },
      { id: "sarmi-mamberamo-raya", title: "Sarmi / Mamberamo Raya", note: "regencies", url: "https://www.papuaheritage.com/papua-provinsi/sarmi-mamberamo-raya" },
      { id: "jayapura-kota-jayapura", title: "Jayapura / Kota Jayapura", note: "regencyCity", url: "https://www.papuaheritage.com/papua-provinsi/jayapura-kota-jayapura" },
      { id: "keerom", title: "Keerom", note: "regency", url: "https://www.papuaheritage.com/papua-provinsi/keerom" }
    ]
  },
  {
    id: "papua-pegunungan",
    name: "Papua Pegunungan",
    subtitle: "pegununganSubtitle",
    sourceColor: "#1186e5",
    color: "#786b87",
    landingUrl: "https://www.papuaheritage.com/pegunungan-tengah",
    intro: "pegununganIntro",
    groups: [
      {
        id: "centrale-regentschappen",
        title: "Tolikara / Lanny Jaya / Mamberamo Tengah / Jayawijaya / Yalimo / Yahukimo / Nduga",
        note: "regencies",
        url: "https://www.papuaheritage.com/pegunungan-tengah/tolikara-lanny-jaya-mamberamo-tengah-jayawijaya-yalimo-yahukimo-nduga"
      },
      {
        id: "pegunungan-bintang",
        title: "Pegunungan Bintang",
        note: "regencyThree",
        url: "https://www.papuaheritage.com/pegunungan-tengah/pegunungan-bintang",
        children: [
          { title: "Jan Sneep I", url: "https://www.papuaheritage.com/pegunungan-tengah/pegunungan-bintang/jan-sneep-i" },
          { title: "Jan Sneep II", url: "https://www.papuaheritage.com/pegunungan-tengah/pegunungan-bintang/jan-sneep-ii" },
          { title: "Jan van de Pavert", url: "https://www.papuaheritage.com/pegunungan-tengah/pegunungan-bintang/jan-van-de-pavert" }
        ]
      }
    ]
  },
  {
    id: "papua-selatan",
    name: "Papua Selatan",
    subtitle: "selatanSubtitle",
    sourceColor: "#519b50",
    color: "#5f745b",
    landingUrl: "https://www.papuaheritage.com/papua-selatan",
    intro: "selatanIntro",
    groups: [
      { id: "merauke", title: "Merauke", note: "regency", url: "https://www.papuaheritage.com/papua-selatan/merauke" },
      {
        id: "asmat-mappi-boven-digoel",
        title: "Asmat / Mappi / Boven Digoel",
        note: "regenciesEight",
        url: "https://www.papuaheritage.com/papua-selatan/asmat-mappi-boven-digoel",
        children: [
          { title: "Kees van Kessel I", url: "https://www.papuaheritage.com/papua-selatan/asmat-mappi-boven-digoel/kees-van-kessel-i" },
          { title: "Kees van Kessel II", url: "https://www.papuaheritage.com/papua-selatan/asmat-mappi-boven-digoel/kees-van-kessel-ii" },
          { title: "Kees van Kessel III", url: "https://www.papuaheritage.com/papua-selatan/asmat-mappi-boven-digoel/kees-van-kessel-iii" },
          { title: "Bert Jannink e.a.", url: "https://www.papuaheritage.com/papua-selatan/asmat-mappi-boven-digoel/bert-jannink-e-a" },
          { title: "Bert van der Voort", url: "https://www.papuaheritage.com/papua-selatan/asmat-mappi-boven-digoel/bert-van-der-voort" },
          { title: "Piet ter Laag e.a.", url: "https://www.papuaheritage.com/papua-selatan/asmat-mappi-boven-digoel/piet-ter-laag-e-a" },
          { title: "Cees Meuwese e.a.", url: "https://www.papuaheritage.com/papua-selatan/asmat-mappi-boven-digoel/cees-meuwese-e-a" },
          { title: "Jan Boelaars e.a.", url: "https://www.papuaheritage.com/papua-selatan/asmat-mappi-boven-digoel/jan-boelaars-e-a" }
        ]
      }
    ]
  }
];

const provinceById = new Map(provinces.map((province) => [province.id, province]));
const sourceColorMap = new Map(provinces.map((province) => [province.sourceColor, province]));
const controls = document.querySelector("#province-controls");
const panel = document.querySelector("#collection-panel");
const mapShell = document.querySelector("#map-shell");
const languagePicker = document.querySelector("#map-language");
let language = "nl";
let selectedProvinceId = "papua-barat-daya";

function translate(key) {
  return translations[language][key];
}

function countLabel(key, count) {
  const [singular, plural = singular] = translate(key).split("|");
  return (count === 1 ? singular : plural).replace("{n}", count);
}

function renderLanguage() {
  document.documentElement.lang = language;
  languagePicker.value = language;
  document.title = translate("title");
  document.querySelector('meta[name="description"]').content = translate("description");
  document.querySelectorAll("[data-text]").forEach((element) => {
    element.textContent = translate(element.dataset.text);
  });
  document.querySelectorAll("[data-label]").forEach((element) => {
    element.setAttribute("aria-label", translate(element.dataset.label));
  });
  mapShell.querySelector("svg")?.setAttribute("aria-label", translate("mapLabel"));
  const mapError = mapShell.querySelector("[data-map-error]");
  if (mapError) mapError.textContent = translate("mapError");
  renderPanel(selectedProvinceId);
}

function countChildren(province) {
  return province.groups.reduce((total, group) => total + (group.children?.length || 0), 0);
}

function panelMeta(province) {
  const groupLabel = countLabel("entries", province.groups.length);
  const childCount = countChildren(province);
  return childCount ? `${groupLabel} · ${countLabel("children", childCount)}` : groupLabel;
}

function groupMarkup(group) {
  const places = group.places?.length
    ? `<ul class="place-list" aria-label="${translate("places")}">${group.places.map((place) => `<li>${place}</li>`).join("")}</ul>`
    : "";
  const children = group.children?.length
    ? `<details class="subcollections" open>
        <summary>${countLabel("personal", group.children.length)}</summary>
        <div class="subcollection-links">
          ${group.children.map((child) => `<a href="${child.url}" target="_blank" rel="noopener">${child.title} <span aria-hidden="true">↗</span></a>`).join("")}
        </div>
      </details>`
    : "";
  return `<article class="collection-item" id="group-${group.id}">
    <a class="collection-link" href="${group.url}" target="_blank" rel="noopener">
      <span><strong>${group.title}</strong><small>${translate(group.note)}</small></span>
      <span class="collection-arrow" aria-hidden="true">↗</span>
    </a>
    ${places}${children}
  </article>`;
}

function renderPanel(provinceId) {
  const province = provinceById.get(provinceId);
  if (!province) return;
  const hasCollectionPages = province.groups.length > 0;
  const panelLabel = translate(hasCollectionPages ? "available" : "provincePage");
  const meta = hasCollectionPages ? `<span class="panel-meta">${panelMeta(province)}</span>` : "";
  const intro = province.intro ? `<p class="province-intro">${translate(province.intro)}</p>` : "";
  const collectionList = hasCollectionPages
    ? `<div class="collection-list">${province.groups.map(groupMarkup).join("")}</div>`
    : "";
  selectedProvinceId = provinceId;
  panel.style.setProperty("--province-color", province.color);
  panel.innerHTML = `
    <div class="panel-topline">
      <span class="panel-index">${panelLabel}</span>
      ${meta}
    </div>
    <h3>${province.name}</h3>
    <p class="province-subtitle">${translate(province.subtitle)}</p>
    ${intro}
    <a class="province-landing" href="${province.landingUrl}" target="_blank" rel="noopener">${translate("openProvince")} <span aria-hidden="true">↗</span></a>
    ${collectionList}`;

  controls.querySelectorAll(".province-button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.province === provinceId));
  });
  updateMapState();
}

function renderControls() {
  controls.innerHTML = provinces.map((province) => `
    <button class="province-button" type="button" data-province="${province.id}" aria-pressed="false" style="--swatch:${province.color}">
      <span class="province-swatch" aria-hidden="true"></span>${province.name}
    </button>`).join("");
  controls.addEventListener("click", (event) => {
    const button = event.target.closest("[data-province]");
    if (button) renderPanel(button.dataset.province);
  });
}

function updateMapState(hoveredProvinceId = null) {
  mapShell.querySelectorAll("[data-province]").forEach((path) => {
    const id = path.dataset.province;
    path.classList.toggle("is-selected", id === selectedProvinceId);
    path.classList.toggle("is-hover", id === hoveredProvinceId);
    path.classList.toggle("is-dimmed", Boolean(hoveredProvinceId) && id !== hoveredProvinceId);
  });
}

async function loadMap() {
  try {
    const response = await fetch("./assets/papua-provinces.svg");
    if (!response.ok) throw new Error("Kaartbestand niet gevonden");
    const text = await response.text();
    const documentFragment = new DOMParser().parseFromString(text, "image/svg+xml");
    const svg = documentFragment.documentElement;
    svg.removeAttribute("width");
    svg.removeAttribute("height");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", translate("mapLabel"));

    svg.querySelectorAll("path").forEach((path) => {
      const style = path.getAttribute("style") || "";
      const match = style.match(/fill:(#[0-9a-f]{6})/i);
      const province = match ? sourceColorMap.get(match[1].toLowerCase()) : null;
      if (!province) return;
      path.dataset.province = province.id;
      path.style.fill = province.color;
      path.setAttribute("aria-hidden", "true");
    });

    const interactiveSvg = document.importNode(svg, true);
    interactiveSvg.addEventListener("pointerover", (event) => {
      const path = event.target.closest("[data-province]");
      if (path) updateMapState(path.dataset.province);
    });
    interactiveSvg.addEventListener("pointerout", (event) => {
      if (event.target.closest("[data-province]")) updateMapState();
    });
    interactiveSvg.addEventListener("click", (event) => {
      const path = event.target.closest("[data-province]");
      if (path) renderPanel(path.dataset.province);
    });

    mapShell.replaceChildren(interactiveSvg);
    updateMapState();
  } catch (error) {
    mapShell.innerHTML = `<p class="map-loading" data-map-error>${translate("mapError")}</p>`;
  }
}

document.querySelectorAll("[data-select-province]").forEach((link) => {
  link.addEventListener("click", () => renderPanel(link.dataset.selectProvince));
});

const requestedLanguage = new URLSearchParams(location.search).get("lang");
if (Object.hasOwn(translations, requestedLanguage)) language = requestedLanguage;

languagePicker.addEventListener("change", () => {
  language = languagePicker.value;
  renderLanguage();
});

renderControls();
renderLanguage();
loadMap();
