/* Renders data/products.js into one list.
   Search, animal type, and feed type combine with AND.
   An empty select means All.
   Category values livestock, poultry, and pet match the product group.
   Other animal values match the animal tags.
   Items with no animals stay visible only when Animal type is All.
   This script does not read an organic flag. There is no organic filter. */
(function () {
  var products = window.MICKELSON_PRODUCTS;
  var form = document.getElementById("product-filters");
  var catalog = document.getElementById("catalog");
  var searchInput = document.getElementById("filter-search");
  var animalSelect = document.getElementById("filter-animal");
  var typeSelect = document.getElementById("filter-type");
  var clearButton = document.getElementById("filter-clear");
  var countEl = document.getElementById("filter-count");
  var emptyEl = document.getElementById("filter-empty");

  if (!products || !catalog || !searchInput || !animalSelect || !typeSelect || !clearButton || !countEl || !emptyEl) {
    return;
  }

  var animalLabels = {
    dairy: "dairy cattle",
    beef: "beef cattle",
    calves: "calves calf",
    horse: "horses horse",
    chicken: "chickens chicken",
    goat: "goats goat",
    sheep: "sheep",
    pig: "pigs pig",
    llama: "llamas llama",
    "wild-bird": "wild birds bird",
    dog: "dogs dog",
    cat: "cats cat",
    deer: "deer"
  };

  var groupLabels = {
    livestock: "livestock",
    poultry: "poultry",
    pet: "pet pets",
    supplies: "supplies"
  };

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

  function searchText(item) {
    var parts = [
      item.name || "",
      item.brand || "",
      item.feedType || "",
      item.type || "",
      groupLabels[item.group] || item.group || ""
    ];
    var animals = item.animals || [];
    for (var i = 0; i < animals.length; i++) {
      parts.push(animals[i]);
      if (animalLabels[animals[i]]) parts.push(animalLabels[animals[i]]);
    }
    return parts.join(" ").toLowerCase();
  }

  function card(item) {
    var article = document.createElement("article");
    article.className = "card";
    article.setAttribute("data-product", "");
    article.setAttribute("data-animals", (item.animals || []).join(" "));
    article.setAttribute("data-types", item.type || "");
    article.setAttribute("data-group", item.group || "");
    article.setAttribute("data-search", searchText(item));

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

  function matchesQuery(item, query) {
    if (!query) return true;
    var haystack = item.getAttribute("data-search") || "";
    var words = query.toLowerCase().split(/\s+/);
    for (var i = 0; i < words.length; i++) {
      if (words[i] && haystack.indexOf(words[i]) === -1) return false;
    }
    return true;
  }

  function matches(item, query, animal, type) {
    if (!matchesAnimal(item, animal)) return false;
    if (type && tokens(item, "data-types").indexOf(type) === -1) return false;
    if (!matchesQuery(item, query)) return false;
    return true;
  }

  function optionExists(select, value) {
    if (!value) return false;
    for (var i = 0; i < select.options.length; i++) {
      if (select.options[i].value === value) return true;
    }
    return false;
  }

  function syncUrl(query, animal, type) {
    if (!window.history || !window.history.replaceState) return;
    var params = new URLSearchParams();
    if (query) params.set("q", query);
    if (animal) params.set("animal", animal);
    if (type) params.set("type", type);
    var qs = params.toString();
    var next = window.location.pathname + (qs ? "?" + qs : "");
    var current = window.location.pathname + window.location.search;
    if (next !== current) window.history.replaceState(null, "", next);
  }

  function apply() {
    var query = searchInput.value.trim();
    var animal = animalSelect.value;
    var type = typeSelect.value;
    var shown = 0;

    for (var i = 0; i < items.length; i++) {
      var on = matches(items[i], query, animal, type);
      items[i].hidden = !on;
      if (on) shown += 1;
    }

    var nextCount = "Showing " + shown + " of " + total;
    if (countEl.textContent !== nextCount) countEl.textContent = nextCount;
    emptyEl.hidden = shown !== 0;
    syncUrl(query, animal, type);
  }

  searchInput.addEventListener("input", apply);
  animalSelect.addEventListener("change", apply);
  typeSelect.addEventListener("change", apply);

  clearButton.addEventListener("click", function () {
    if (searchInput.value === "" && animalSelect.value === "" && typeSelect.value === "") return;
    searchInput.value = "";
    animalSelect.value = "";
    typeSelect.value = "";
    apply();
  });

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      apply();
    });
  }

  var params = new URLSearchParams(window.location.search);
  var animalParam = params.get("animal");
  var typeParam = params.get("type");
  var queryParam = params.get("q");
  if (optionExists(animalSelect, animalParam)) animalSelect.value = animalParam;
  if (optionExists(typeSelect, typeParam)) typeSelect.value = typeParam;
  if (queryParam) searchInput.value = queryParam;

  apply();
})();
