/* What we carry filters.
   Each [data-product] item may set data-animals and data-types (space-separated
   option values from products.html). An item is shown when it matches both
   selected filters. An empty value means All. Items with no data-animals stay
   visible only when Animal type is All.
   data-organic is reserved for a later flag. This script does not read it,
   and there is no organic filter. */
(function () {
  var filters = document.getElementById("product-filters");
  var catalog = document.getElementById("product-catalog");
  var animalSelect = document.getElementById("filter-animal");
  var typeSelect = document.getElementById("filter-type");
  var clearButton = document.getElementById("filter-clear");
  var status = document.getElementById("filter-status");
  var countEl = document.getElementById("filter-count");
  var emptyEl = document.getElementById("filter-empty");

  if (!filters || !catalog || !animalSelect || !typeSelect || !clearButton || !status || !countEl || !emptyEl) {
    return;
  }

  var items = catalog.querySelectorAll("[data-product]");
  var sections = catalog.querySelectorAll("section");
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
    var markedFirst = false;
    for (var s = 0; s < sections.length; s++) {
      var section = sections[s];
      var showSection = !!section.querySelector("[data-product]:not([hidden])");
      section.hidden = !showSection;
      var blurbs = section.querySelectorAll("p");
      for (var p = 0; p < blurbs.length; p++) blurbs[p].hidden = filtering;
      var first = showSection && !markedFirst;
      section.classList.toggle("is-first-shown", first);
      if (showSection) markedFirst = true;
    }

    var nextCount = "Showing " + shown + " of " + total;
    if (countEl.textContent !== nextCount) countEl.textContent = nextCount;
    if (emptyEl.hidden !== (shown !== 0)) emptyEl.hidden = shown !== 0;
  }

  function onFilterInput() {
    apply();
  }

  animalSelect.addEventListener("change", onFilterInput);
  typeSelect.addEventListener("change", onFilterInput);
  animalSelect.addEventListener("input", onFilterInput);
  typeSelect.addEventListener("input", onFilterInput);

  clearButton.addEventListener("click", function () {
    if (animalSelect.value === "" && typeSelect.value === "") return;
    animalSelect.value = "";
    typeSelect.value = "";
    apply();
  });

  apply();
  filters.hidden = false;
  status.hidden = false;
})();
