const response = await fetch("recipes/chicken-bowl.json");
const recipe = await response.json();
console.log(recipe.name);

const container = document.getElementById("recipe-list");
console.log(container.id);

const heading = document.createElement("h2");
heading.textContent = recipe.name;
console.log(heading);
container.append(heading);

const list = document.createElement("ul");
for (const ingredient of recipe.ingredients) {
  const listItem = document.createElement("li");
  listItem.textContent = ingredient["item"];
  list.append(listItem);
  console.log(ingredient);
  console.log(listItem.textContent);
}
container.append(list);

const table = document.createElement("table");
container.append(table);

const header = document.createElement("tr");
const headerItem = document.createElement("th");
headerItem.textContent = "Name";

const headerQty = document.createElement("th");
headerQty.textContent = "Quantity";

const headerUnit = document.createElement("th");
headerUnit.textContent = "Unit";

header.append(headerItem, headerQty, headerUnit);

table.append(header);

for (const ingredient of recipe.ingredients) {
  const row = document.createElement("tr");

  const item = document.createElement("td");
  item.textContent = ingredient["item"];

  const qty = document.createElement("td");
  qty.textContent = ingredient["qty"];

  const unit = document.createElement("td");
  unit.textContent = ingredient["unit"];

  row.append(item, qty, unit);
  table.append(row);
}
