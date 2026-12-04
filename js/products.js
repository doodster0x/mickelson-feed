/* Renders data/products.js into one list.
   Animal type filters that list. An empty select means All.
   Category values livestock, poultry, and pet match the product group.
   Other animal values match the animal tags.
   Items with no animals stay visible only when Animal type is All.
   This script does not read an organic flag. There is no organic filter. */
(function () {
  var products = window.MICKELSON_PRODUCTS;
  var catalog = document.getElementById("catalog");
  var animalSelect = document.getElementById("filter-animal");
  var clearButton = document.getElementById("filter-clear");
  var countEl = document.getElementById("filter-count");
  var emptyEl = document.getElementById("filter-empty");

  if (!products || !catalog || !animalSelect || !clearButton || !countEl || !emptyEl) {
    return;
  }

  var groupValues = {
    livestock: true,
    poultry: true,
    pet: true,
    supplies: true
  };

  function localSrc(src) {
    if (!src || /^[a-z]+:/i.test(src) || src.indexOf("//") === 0) {
      return "images/feed-bag.svg";
    }
    return src;
  }

  function card(item) {
    var article = document.createElement("article");
    article.className = "card";
    article.setAttribute("data-product", "");
    article.setAttribute("data-animals", (item.animals || []).join(" "));
    article.setAttribute("data-group", item.group || "");

    var img = document.createElement("img");
    img.src = localSrc(item.image);
    img.alt = item.imageAlt || item.name || "Feed bag";
    img.width = 640;
    img.height = 480;

    var body = document.createElement("div");
    body.className = "card-body";

    if (item.brand) {
      var brand = document.createElement("p");
      brand.className = "brand";
      brand.textContent = item.brand;
      body.appendChild(brand);
    }

    var name = document.createElement("h3");
    name.textContent = item.name || "Feed";
    body.appendChild(name);

    if (item.feedType) {
      var feed = document.createElement("p");
      feed.className = "feed-type";
      feed.textContent = item.feedType;
      body.appendChild(feed);
    }

    if (item.bagSize) {
      var bag = document.createElement("p");
      bag.className = "bag-size";
      bag.textContent = item.bagSize;
      body.appendChild(bag);
    }

    if (item.price) {
      var price = document.createElement("p");
      price.className = "price";
      price.textContent = item.price;
      body.appendChild(price);
    }

    article.appendChild(img);
    article.appendChild(body);
    return article;
  }

  catalog.textContent = "";
  products.forEach(function (item) {
    catalog.appendChild(card(item));
  });

  var items = catalog.querySelectorAll("[data-product]");
  var total = items.length;

  function tokens(el, attr) {
    var raw = el.getAttribute(attr);
    if (!raw) return [];
    return raw.trim().split(/\s+/);
  }

  function matchesAnimal(item, animal) {
    if (!animal) return true;
    if (groupValues[animal]) return item.getAttribute("data-group") === animal;
    return tokens(item, "data-animals").indexOf(animal) !== -1;
  }

  function optionExists(select, value) {
    if (!value) return false;
    for (var i = 0; i < select.options.length; i++) {
      if (select.options[i].value === value) return true;
    }
    return false;
  }

  function syncUrl(animal) {
    if (!window.history || !window.history.replaceState) return;
    var params = new URLSearchParams();
    if (animal) params.set("animal", animal);
    var qs = params.toString();
    var next = window.location.pathname + (qs ? "?" + qs : "");
    var current = window.location.pathname + window.location.search;
    if (next !== current) window.history.replaceState(null, "", next);
  }

  function apply() {
    var animal = animalSelect.value;
    var shown = 0;

    for (var i = 0; i < items.length; i++) {
      var on = matchesAnimal(items[i], animal);
      items[i].hidden = !on;
      if (on) shown += 1;
    }

    var nextCount = "Showing " + shown + " of " + total;
    if (countEl.textContent !== nextCount) countEl.textContent = nextCount;
    emptyEl.hidden = shown !== 0;
    syncUrl(animal);
  }

  animalSelect.addEventListener("change", apply);

  clearButton.addEventListener("click", function () {
    if (animalSelect.value === "") return;
    animalSelect.value = "";
    apply();
  });

  var params = new URLSearchParams(window.location.search);
  var animalParam = params.get("animal");
  if (optionExists(animalSelect, animalParam)) animalSelect.value = animalParam;

  apply();
})();
