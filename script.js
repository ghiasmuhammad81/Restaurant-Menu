const sectionsDiv = document.getElementById("sections");
const itemsDiv = document.getElementById("items");
const optionsDiv = document.getElementById("options");
const choicesDiv = document.getElementById("choices");

const itemsColumn = document.getElementById("itemsColumn");
const optionsColumn = document.getElementById("optionsColumn");
const choicesColumn = document.getElementById("choicesColumn");

menuData.forEach((section, sectionIndex) => {
  addSectionBtn.onclick = function () {
};

addSectionBtn.onclick = function () {
  const name = prompt("Menu Section");

  if (name) {
    menuData.push({
      name: name,
      items: []
    });

    showSections();
  }
};

  const card = document.createElement("div");
  card.className = "card";
  card.innerText = section.name;

  card.onclick = () => {
    showItems(sectionIndex);
  };

  sectionsDiv.appendChild(card);
});

function showItems(sectionIndex) {
  itemsDiv.innerHTML = "";
  optionsDiv.innerHTML = "";
  choicesDiv.innerHTML = "";

  itemsColumn.classList.remove("hidden");
  optionsColumn.classList.add("hidden");
  choicesColumn.classList.add("hidden");

  const items = menuData[sectionIndex].items;

  items.forEach((item, itemIndex) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerText = item.name;

    card.onclick = () => {
      showOptions(sectionIndex, itemIndex);
    };

    itemsDiv.appendChild(card);
  });
}

function showOptions(sectionIndex, itemIndex) {
  optionsDiv.innerHTML = "";
  choicesDiv.innerHTML = "";

  optionsColumn.classList.remove("hidden");
  choicesColumn.classList.add("hidden");

  const options = menuData[sectionIndex].items[itemIndex].options;

  options.forEach((option, optionIndex) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerText = option.name;

    card.onclick = () => {
      showChoices(sectionIndex, itemIndex, optionIndex);
    };

    optionsDiv.appendChild(card);
  });
}

function showChoices(sectionIndex, itemIndex, optionIndex) {
  choicesDiv.innerHTML = "";
  choicesColumn.classList.remove("hidden");

  const choices =
    menuData[sectionIndex].items[itemIndex].options[optionIndex].choices;

  choices.forEach(choice => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerText = choice;
    choicesDiv.appendChild(card);
  });
}
