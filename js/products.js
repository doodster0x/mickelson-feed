/* Renders data/products.js into cards and filters them.
   Animal type and feed type combine with AND. An empty select means All.
   Items with no animals stay visible only when Animal type is All.
   This script does not read an organic flag. There is no organic filter. */
(function () {
  var products = window.MICKELSON_PRODUCTS;
  var catalog = document.getElementById("catalog");
  var animalSelect = document.getElementById("filter-animal");
  var typeSelect = document.getElementById("filter-type");
  var clearButton = document.getElementById("filter-clear");
  var countEl = document.getElementById("filter-count");
  var emptyEl = document.getElementById("filter-empty");

  if (!products || !catalog || !animalSelect || !typeSelect || !clearButton || !countEl || !emptyEl) {
    return;
  }

  var groups = [
    {
      id: "livestock",
      title: "Livestock feed",
      text: "Sample bags for goats, horses, calves, and a multi-species supplement."
    },
    {
      id: "poultry",
      title: "Poultry",
      text: "Sample bags for laying hens and chicks."
    },
    {
      id: "pet",
      title: "Pet food",
      text: "Sample dog food."
    },
    {
      id: "supplies",
      title: "Supplies",
      text: "No sample supplies in this preview."
    }
  ];

  function localSrc(src) {
    if (!src || /^[a-z]+:/i.test(src) || src.indexOf("//") === 0) {
      return "images/placeholder-bag.svg";
    }
    return src;
  }

  function card(item) {
    var article = document.createElement("article");
    article.className = "card";
    article.setAttribute("data-product", "");
    article.setAttribute("data-animals", (item.animals || []).join(" "));
    article.setAttribute("data-types", item.type || "");

    var img = document.createElement("img");
    img.src = localSrc(item.image);
    img.alt = item.imageAlt || "Placeholder product picture";
    img.width = 640;
    img.height = 480;

    var body = document.createElement("div");
    body.className = "card-body";

    var sample = document.createElement("p");
    sample.className = "sample-flag";
    sample.textContent = "Sample";

    var brand = document.createElement("p");
    brand.className = "brand";
    brand.textContent = item.brand || "Brand placeholder";

    var name = document.createElement("h3");
    name.textContent = item.name || "Placeholder item";

    var feed = document.createElement("p");
    feed.className = "feed-type";
    feed.textContent = item.feedType || "Feed type placeholder";

    var bag = document.createElement("p");
    bag.className = "bag-size";
    bag.textContent = item.bagSize || "";
    if (!item.bagSize) bag.hidden = true;

    var price = document.createElement("p");
    price.className = "price";
    price.textContent = item.price || "Price TBD";

    body.appendChild(sample);
    body.appendChild(brand);
    body.appendChild(name);
    body.appendChild(feed);
    body.appendChild(bag);
    body.appendChild(price);
    article.appendChild(img);
    article.appendChild(body);
    return article;
  }

  var known = {};
  groups.forEach(function (group) {
    known[group.id] = true;
  });
  products.forEach(function (item) {
    if (!known[item.group]) {
      groups.push({
        id: item.group || "other",
        title: "Other",
        text: "Placeholder cards that do not sit in a named group."
      });
      known[item.group || "other"] = true;
    }
  });

  catalog.textContent = "";
  groups.forEach(function (group) {
    var section = document.createElement("section");
    section.id = group.id;
    section.className = "product-group";
    section.setAttribute("data-group", group.id);

    var heading = document.createElement("h2");
    heading.textContent = group.title;

    var blurb = document.createElement("p");
    blurb.className = "group-blurb";
    blurb.textContent = group.text;

    var grid = document.createElement("div");
    grid.className = "grid";

    products.forEach(function (item) {
      var key = item.group || "other";
      if (key === group.id) grid.appendChild(card(item));
    });

    section.appendChild(heading);
    section.appendChild(blurb);
    section.appendChild(grid);
    catalog.appendChild(section);
  });

  var items = catalog.querySelectorAll("[data-product]");
  var sections = catalog.querySelectorAll(".product-group");
  var total = items.length;

  function tokens(el, attr) {
    var raw = el.getAttribute(attr);
    if (!raw) return [];
    return raw.trim().split(/\s+/);
  }

  function matches(item, animal, type) {
    if (animal && tokens(item, "data-animals").indexOf(animal) === -1) return false;
    if (type && tokens(item, "data-types").indexOf(type) === -1) return false;
    return true;
  }

  function optionExists(select, value) {
    if (!value) return false;
    for (var i = 0; i < select.options.length; i++) {
      if (select.options[i].value === value) return true;
    }
    return false;
  }

  function apply() {
    var animal = animalSelect.value;
    var type = typeSelect.value;
    var shown = 0;

    for (var i = 0; i < items.length; i++) {
      var on = matches(items[i], animal, type);
      items[i].hidden = !on;
      if (on) shown += 1;
    }

    var filtering = animal !== "" || type !== "";
    for (var s = 0; s < sections.length; s++) {
      var section = sections[s];
      var any = section.querySelector("[data-product]:not([hidden])");
      section.hidden = !any;
      var blurb = section.querySelector(".group-blurb");
      if (blurb) blurb.hidden = filtering;
    }

    var nextCount = "Showing " + shown + " of " + total;
    if (countEl.textContent !== nextCount) countEl.textContent = nextCount;
    emptyEl.hidden = shown !== 0;
  }

  animalSelect.addEventListener("change", apply);
  typeSelect.addEventListener("change", apply);

  clearButton.addEventListener("click", function () {
    if (animalSelect.value === "" && typeSelect.value === "") return;
    animalSelect.value = "";
    typeSelect.value = "";
    apply();
  });

  var params = new URLSearchParams(window.location.search);
  var animalParam = params.get("animal");
  var typeParam = params.get("type");
  if (optionExists(animalSelect, animalParam)) animalSelect.value = animalParam;
  if (optionExists(typeSelect, typeParam)) typeSelect.value = typeParam;

  apply();

  if (window.location.hash) {
    var target = document.getElementById(window.location.hash.slice(1));
    if (target && !target.hidden && target.scrollIntoView) {
      target.scrollIntoView();
    }
  }
})();
