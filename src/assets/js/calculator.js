(function () {
  var form = document.querySelector("[data-calculator]");
  var out = document.querySelector("[data-calculator-result]");
  var summary = document.querySelector("[data-estimate-summary]");
  if (!form || !out) return;

  var number = new Intl.NumberFormat("en-CA");

  function field(name) {
    return Number(form.elements[name].value);
  }

  function line(term, value) {
    var row = document.createElement("div");
    var dt = document.createElement("dt");
    var dd = document.createElement("dd");
    dt.textContent = term;
    dd.textContent = value;
    row.append(dt, dd);
    return { dt: dt, dd: dd };
  }

  function render(messageNode) {
    out.replaceChildren(messageNode);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var guests = field("guests");
    var hours = field("hours");
    var rate = field("rate");
    var beer = field("beer");
    var wine = field("wine");
    var spirits = field("spirits");
    var na = field("nonalcoholic");

    if (!Number.isFinite(guests) || guests < 1) {
      render(error("Enter the number of guests."));
      return;
    }
    if (!Number.isFinite(hours) || hours <= 0) {
      render(error("Enter the length of the event in hours."));
      return;
    }
    if (!Number.isFinite(rate) || rate <= 0) {
      render(error("Enter a drinks-per-guest planning rate."));
      return;
    }

    var parts = [beer, wine, spirits, na];
    if (parts.some(function (n) { return !Number.isFinite(n) || n < 0; })) {
      render(error("Each drink share needs a number from 0 to 100."));
      return;
    }
    var sum = beer + wine + spirits + na;
    if (Math.round(sum) !== 100) {
      render(error("Beer, wine, spirits and non-alcoholic shares need to add up to 100. They currently add up to " + sum + "."));
      return;
    }

    var drinks = guests * hours * rate;
    var beerDrinks = drinks * (beer / 100);
    var wineDrinks = drinks * (wine / 100);
    var spiritDrinks = drinks * (spirits / 100);
    var naDrinks = drinks * (na / 100);
    var spare = form.elements.buffer.checked ? 1.1 : 1;

    var beerCans = Math.ceil(beerDrinks * spare);
    var wineBottles = Math.ceil((wineDrinks * spare) / 5);
    var spiritBottles = Math.ceil((spiritDrinks * spare) / 16);
    var naServings = Math.ceil(naDrinks * spare);

    var box = document.createElement("div");
    var heading = document.createElement("h3");
    heading.textContent = "Planning estimate";
    var formula = document.createElement("p");
    formula.textContent =
      number.format(guests) +
      " guests × " +
      hours +
      " hours × " +
      rate +
      (rate === 1 ? " drink" : " drinks") +
      " per guest per hour = about " +
      number.format(Math.round(drinks)) +
      " drinks.";

    var list = document.createElement("dl");
    [
      ["Beer or cider, 355 ml cans", number.format(beerCans)],
      ["Wine, 750 ml bottles (5 glasses of 150 ml)", number.format(wineBottles)],
      ["Spirits, 750 ml bottles (16 pours of 45 ml)", number.format(spiritBottles)],
      ["Non-alcoholic servings", number.format(naServings)],
    ].forEach(function (pair) {
      var dt = document.createElement("dt");
      var dd = document.createElement("dd");
      dt.textContent = pair[0];
      dd.textContent = pair[1];
      list.append(dt, dd);
    });

    var note = document.createElement("p");
    note.textContent = spare === 1.1
      ? "These counts include a 10% spare for spillage and a change of mind. Turn that off if you want the bare figure."
      : "These counts are the bare figure, with no spare added.";

    var caution = document.createElement("p");
    caution.textContent =
      "This is an ordering worksheet, not a serving recommendation and not a licence condition. Have water and a real non-alcoholic option. Do not serve anyone who should not be drinking, and follow your province’s service rules.";

    box.append(heading, formula, list, note, caution);
    render(box);

    if (summary) {
      summary.value =
        formula.textContent +
        " Beer cans: " + beerCans +
        ". Wine bottles: " + wineBottles +
        ". Spirit bottles: " + spiritBottles +
        ". Non-alcoholic servings: " + naServings +
        (spare === 1.1 ? ". Includes a 10% spare." : ".");
    }
  });

  function error(text) {
    var p = document.createElement("p");
    p.className = "form-error";
    p.setAttribute("role", "alert");
    p.textContent = text;
    return p;
  }
})();
