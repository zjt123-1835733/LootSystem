// app.js — CA10 Loot System

"use strict";

// This array is declared outside the event handler so the stored loot 
// persists between separate button clicks. Each click pushes into
// the same array instead of starting over.

const lootItems = [];

const MinLootValue = 0;

// Element references (queried once with getElementById; never reassigned)

const lootNameInput = document.getElementById("loot-name");
const lootValueInput = document.getElementById("loot-value");
const addLootButton = document.getElementById("add-loot-button");
const lootListOutput = document.getElementById("loot-list");
const totalValueOutput = document.getElementById("total-value");
const messageOutput = document.getElementById("message");

// Helper functions
// User text is placed into innerHTML when rendering, so it is escaped first.
function escapeHtml(text) {
  const replacements = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  };

  let result = "";

  for (let i = 0; i < text.length; i += 1) {
    const character = text.charAt(i);
    result += replacements[character] || character;
  }

  return result;
}

// Formats a number with grouped thousands and two decimals.
function formatValue(amount) {
  return amount.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

// Writes a validation message into the page.
function showMessage(text) {
  messageOutput.textContent = text;
}

// Clears any previous validation message after a successful add.
function clearMessage() {
  messageOutput.textContent = "";
}

// Checks data type and value range. Returns an object describing the result so
// the caller can both decide whether to store the loot and show the right message.
function validateInput(name, rawValue) {
  // Convert once at the top of the block so the numeric form is reused below.
  const numericValue = Number(rawValue);

  if (name.length === 0) {
    return { isValid: false, message: "Please enter a loot name." };
  }

  // an empty value field is caught explicitly before the NaN check below.
  if (rawValue.length === 0) {
    return { isValid: false, message: "Please enter a loot value." };
  }

  // Number.isNaN is used instead of the global isNaN to avoid type coercion.
  if (Number.isNaN(numericValue)) {
    return { isValid: false, message: "Loot value must be a valid number." };
  }

  if (numericValue < MinLootValue) {
    return { isValid: false, message: "Loot value cannot be negative." };
  }

  return { isValid: true, message: "", value: numericValue };
}

// Loops through the stored objects to build the whole list as one string, then
// assigns to innerHTML a single time.
function renderLootList() {
  if (lootItems.length === 0) {
    lootListOutput.innerHTML =
      "<li class=\"empty\">No loot yet. Add your first item above.</li>";
    return;
  }

  let listMarkup = "";

  for (let i = 0; i < lootItems.length; i += 1) {
    const currentItem = lootItems[i];
    const safeName = escapeHtml(currentItem.name);
    const safeValue = formatValue(currentItem.value);

    listMarkup += "<li>";
    listMarkup += "<span class=\"loot-name\">" + safeName + "</span>";
    listMarkup += "<span class=\"loot-value\">" + safeValue + "</span>";
    listMarkup += "</li>";
  }

  lootListOutput.innerHTML = listMarkup;
}

// Loops through the array to sum each object's value using dot notation, then
// writes the formatted total to the page once.
function renderTotalValue() {
  let totalValue = 0;

  for (let i = 0; i < lootItems.length; i += 1) {
    totalValue += lootItems[i].value;
  }

  totalValueOutput.textContent = "Total Loot Value: " + formatValue(totalValue);
}

// Event handler

// Runs once per click.
function handleAddLoot() {
  // Trim the name so spaces alone are not treated as a valid item.
  const enteredName = lootNameInput.value.trim();
  const enteredValue = lootValueInput.value.trim();
  const result = validateInput(enteredName, enteredValue);

  // Invalid data is never pushed into the array; show a message and stop.
  if (!result.isValid) {
    showMessage(result.message);
    return;
  }

  const newLoot = {
    name: enteredName,
    value: result.value
  };

  lootItems.push(newLoot);

  clearMessage();
  renderLootList();
  renderTotalValue();

  // Reset the form and return focus so the next item is quick to enter.
  lootNameInput.value = "";
  lootValueInput.value = "";
  lootNameInput.focus();
}

// Startup

// Respond to the button click. After this line the program waits (idle) and
// only does work when the event fires.
addLootButton.addEventListener("click", handleAddLoot);

// Render the initial empty state so the display areas are never blank.
renderLootList();
renderTotalValue();

/*
  Debugging Reflection

  I set a breakpoint at the top of handleAddLoot (on the `const newLoot` line)
  and clicked "Add Loot" with a valid item.

  What I observed:
  - Paused at the breakpoint, lootItems still held only the items from previous
    clicks, and the page still showed the old list and old total. The new item
    existed only in the input fields, not yet in the data.

  When state changed:
  - State changed on the `lootItems.push(newLoot)` line. Stepping over it, the
    array length increased by one and the new object appeared in lootItems.
    Importantly, the page had NOT changed yet at this point.

  When the screen updated:
  - The screen only updated when renderLootList() and renderTotalValue() ran a
    few lines later. Those functions are the moment the data becomes visible,
    because they write to innerHTML and textContent.

  Conclusion:
  - The data (state) changes first, and the interface updates afterward, only
    when the render functions run. In event-driven code these are two separate
    steps: mutating the array does nothing visible on its own. This is the key
    difference from the terminal version, where output happened immediately in
    the same loop that built the data.
*/
