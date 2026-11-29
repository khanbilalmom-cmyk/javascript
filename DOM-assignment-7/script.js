const itemInput = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const itemList = document.getElementById("itemList");
const clearBtn = document.getElementById("clearBtn");
const counter = document.getElementById("counter");

// Update Counter
function updateCounter() {
  counter.textContent = "Total Items: " + itemList.children.length;
}

// Task 1 & 2: Add Item and Prevent Empty Items
addBtn.addEventListener("click", function () {
  let text = itemInput.value.trim();

  if (text === "") {
    alert("Item cannot be empty");
    return;
  }

  let li = document.createElement("li");

  li.textContent = text;

  itemList.appendChild(li);

  itemInput.value = "";

  updateCounter();
});

// Task 3: Delete Item Using Event Delegation
itemList.addEventListener("click", function (event) {
  if (event.target.tagName === "LI") {
    event.target.remove();
    updateCounter();
  }
});

// Task 4: Mark Item as Completed
itemList.addEventListener("dblclick", function (event) {
  if (event.target.tagName === "LI") {
    event.target.classList.toggle("completed");
  }
});

// Task 5: Clear All Items
clearBtn.addEventListener("click", function () {
  itemList.innerHTML = "";

  updateCounter();
});

// Task 6: Item Counter
updateCounter();
