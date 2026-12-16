(function () {
  "use strict";

  const viewer = document.getElementById("anatomy-viewer");
  const panelTitle = document.getElementById("panel-title");
  const panelContent = document.getElementById("panel-content");
  const clearButton = document.getElementById("clear-selection");
  const mode2dButton = document.getElementById("mode-2d");
  const mode3dButton = document.getElementById("mode-3d");
  const viewModeLabel = document.getElementById("view-mode-label");
  const threeDControls = document.getElementById("three-d-controls");
  const threeDCredit = document.getElementById("three-d-credit");

  let regions = [];
  let sources = [];
  let selectedRegionId = null;
  let loadErrors = [];
  let twoDMarkup = "";
  let currentMode = "3d";
  let currentSystem = "skeletal";

  function escapeSelectorAttribute(value) {
    const stringValue = String(value);

    if (window.CSS && typeof window.CSS.escape === "function") {
      return window.CSS.escape(stringValue);
    }

    return stringValue.replace(/["\\]/g, "\\$&");
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function setPanelMessage(title, message) {
    panelTitle.textContent = title;
    panelContent.textContent = message;
  }

  function clearSelection() {
    if (selectedRegionId) {
      const previous = viewer.querySelector(
        '[data-region-id="' + escapeSelectorAttribute(selectedRegionId) + '"]'
      );
      if (previous) {
        previous.classList.remove("selected");
        previous.setAttribute("aria-pressed", "false");
      }
    }

    selectedRegionId = null;
    clearButton.disabled = true;
    panelTitle.textContent = "Nenhuma região selecionada";
    panelContent.innerHTML = "<p>Selecione uma região no desenho ou use Tab e Enter.</p>";
  }

  function renderSourceLinks(sourceIds) {
    if (!sourceIds || !sourceIds.length) {
      return "";
    }

    const links = sources
      .filter(function (source) {
        return sourceIds.includes(source.id);
      })
      .map(function (source) {
        if (source.url) {
          return (
            '<a class="source-link" href="' +
            escapeHtml(source.url) +
            '" target="_blank" rel="noreferrer">' +
            escapeHtml(source.title) +
            "</a>"
          );
        }
        return escapeHtml(source.title);
      });

    return links.length ? links.join("<br>") : "";
  }

  function selectRegion(regionId) {
    const region = regions.find(function (item) {
      return item.id === regionId;
    });

    if (!region) {
      setPanelMessage("Região não disponível", "Esta região não possui dados validados.");
      return;
    }

    if (selectedRegionId && selectedRegionId !== regionId) {
      const previous = viewer.querySelector(
        '[data-region-id="' + escapeSelectorAttribute(selectedRegionId) + '"]'
      );
      if (previous) {
        previous.classList.remove("selected");
        previous.setAttribute("aria-pressed", "false");
      }
    }

    selectedRegionId = regionId;
    const selected = viewer.querySelector(
      '[data-region-id="' + escapeSelectorAttribute(regionId) + '"]'
    );

    if (selected) {
      selected.classList.add("selected");
      selected.setAttribute("aria-pressed", "true");
    }

    clearButton.disabled = false;
    panelTitle.textContent = region.names["pt-BR"];

    let html =
      "<dl>" +
      "<dt>Nome latino</dt>" +
      "<dd>" +
      (region.names.la ? escapeHtml(region.names.la) : "Pendente de revisão veterinária") +
      "</dd>" +
      "<dt>Descrição funcional</dt>" +
      "<dd>" +
      escapeHtml(region.description["pt-BR"]) +
      "</dd>";

    const references = renderSourceLinks(region.sourceIds);
    if (references) {
      html +=
        "<dt>Referência</dt>" +
        "<dd>" +
        references +
        "</dd>";
    }

    if (region.status !== "published" && region.status !== "scientifically_reviewed") {
      html +=
        "<dt>Status científico</dt>" +
        "<dd>Aguardando revisão veterinária.</dd>";
    }

    html += "</dl>";
    panelContent.innerHTML = html;
  }

  function bindRegions() {
    const elements = viewer.querySelectorAll("[data-region-id]");

    elements.forEach(function (element) {
      const regionId = element.dataset.regionId;
      const region = regions.find(function (item) {
        return item.id === regionId;
      });

      if (!region) {
        element.setAttribute("aria-hidden", "true");
        return;
      }

      element.classList.add("selectable-region");
      element.setAttribute("role", "button");
      element.setAttribute("tabindex", "0");
      element.setAttribute("aria-label", region.names["pt-BR"]);
      element.setAttribute("aria-pressed", "false");

      element.addEventListener("click", function () {
        selectRegion(regionId);
      });

      element.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectRegion(regionId);
        }
      });
    });
  }

  async function loadJson(path) {
    const response = await fetch(path);
    if (!response.ok) {
      throw new Error("Não foi possível carregar " + path + " (" + response.status + ")");
    }
    return response.json();
  }

  async function initialize() {
    try {
      const response = await fetch("./assets/vaca-lateral.svg");
      if (!response.ok) {
        throw new Error("Não foi possível carregar a representação SVG (" + response.status + ")");
      }

      const svgText = await response.text();
      twoDMarkup = svgText;
      if (currentMode === "2d") {
        viewer.innerHTML = svgText;
      }
    } catch (error) {
      loadErrors.push(error.message);
      viewer.innerHTML =
        '<p class="loading-label" role="alert">Não foi possível carregar a representação SVG.</p>';
    }

    try {
      const data = await Promise.all([
        loadJson("./data/regions.json"),
        loadJson("./data/sources.json")
      ]);

      regions = Array.isArray(data[0].regions) ? data[0].regions : [];
      sources = Array.isArray(data[1].sources) ? data[1].sources : [];

      if (!regions.length) {
        throw new Error("O arquivo de regiões não contém dados utilizáveis.");
      }

      bindRegions();
    } catch (error) {
      loadErrors.push(error.message);
      setPanelMessage(
        "Dados anatômicos indisponíveis",
        "Não foi possível carregar as informações da visualização. " + error.message
      );
    }

    if (loadErrors.length) {
      const detail = loadErrors.join(" ");
      panelContent.setAttribute("role", "alert");
      panelContent.textContent =
        "Parte do módulo não pôde ser carregada. " + detail;
    }
  }

  clearButton.addEventListener("click", clearSelection);

  function setMode(mode) {
    if (mode === currentMode) {
      return;
    }

    if (mode === "2d") {
      currentMode = "2d";
      mode2dButton.classList.add("active");
      mode2dButton.setAttribute("aria-pressed", "true");
      mode3dButton.classList.remove("active");
      mode3dButton.setAttribute("aria-pressed", "false");
      threeDControls.hidden = true;
      if (threeDCredit) {
        threeDCredit.hidden = true;
      }
      viewModeLabel.textContent = "Vista lateral direita";
      clearButton.hidden = false;
      clearSelection();

      viewer.innerHTML = twoDMarkup;
      bindRegions();
      panelTitle.textContent = "Nenhuma região selecionada";
      panelContent.innerHTML =
        "<p>Selecione uma região no desenho ou use Tab e Enter.</p>";
      return;
    }

    clearSelection();
    currentMode = "3d";
    mode2dButton.classList.remove("active");
    mode2dButton.setAttribute("aria-pressed", "false");
    mode3dButton.classList.add("active");
    mode3dButton.setAttribute("aria-pressed", "true");
    threeDControls.hidden = false;
    if (threeDCredit) {
      threeDCredit.hidden = false;
    }
    viewModeLabel.textContent = "Protótipo tridimensional";
    clearButton.hidden = true;
    renderThreeD(currentSystem);
  }

  function renderThreeD(system) {
    currentSystem = system;
    document.querySelectorAll(".system-button").forEach(function (button) {
      const active = button.dataset.system === system;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });

    if (window.OctoAnatomy3D) {
      window.OctoAnatomy3D.renderSystem(system);
      return;
    }

    panelTitle.textContent = "Protótipo 3D — " + systemLabel(system);
    panelContent.innerHTML =
      "<p>O visualizador 3D ainda está carregando.</p>";
  }

  function systemLabel(system) {
    const labels = {
      skeletal: "Esqueleto",
      muscular: "Muscular",
      visceral: "Órgãos",
      integumentary: "Pele"
    };
    return labels[system] || "Sistema";
  }

  mode2dButton.addEventListener("click", function () {
    setMode("2d");
  });

  mode3dButton.addEventListener("click", function () {
    setMode("3d");
  });

  document.querySelectorAll(".system-button").forEach(function (button) {
    button.addEventListener("click", function () {
      renderThreeD(button.dataset.system);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && selectedRegionId) {
      clearSelection();
      clearButton.focus();
    }
  });

  initialize();
})();
