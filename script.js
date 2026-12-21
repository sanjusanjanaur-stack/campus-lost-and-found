const itemForm = document.getElementById("itemForm");
const itemList = document.getElementById("itemList");
const search = document.getElementById("search");
const message = document.getElementById("message");

let items = JSON.parse(
    localStorage.getItem("campusItems") || "[]"
);

let currentFilter = "All";

// Save items in browser storage
function saveItems() {
    localStorage.setItem(
        "campusItems",
        JSON.stringify(items)
    );
}

// Submit item details
itemForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const item = {
        id: Date.now(),
        type: document.getElementById("type").value,
        name: document.getElementById("itemName").value.trim(),
        category: document.getElementById("category").value,
        description: document.getElementById("description").value.trim(),
        location: document.getElementById("location").value.trim(),
        date: document.getElementById("date").value,
        personName: document.getElementById("personName").value.trim(),
        email: document.getElementById("email").value.trim()
    };

    items.unshift(item);

    saveItems();
    displayItems();

    message.textContent = "Your report was submitted successfully!";

    itemForm.reset();
});

// Display items
function displayItems() {
    const keyword = search.value.toLowerCase();

    itemList.innerHTML = "";

    const filteredItems = items.filter(function(item) {
        const matchesSearch =
            item.name.toLowerCase().includes(keyword) ||
            item.category.toLowerCase().includes(keyword) ||
            item.location.toLowerCase().includes(keyword);

        const matchesType =
            currentFilter === "All" ||
            item.type === currentFilter;

        return matchesSearch && matchesType;
    });

    if (filteredItems.length === 0) {
        itemList.innerHTML = "<p>No items found.</p>";
        return;
    }

    filteredItems.forEach(function(item) {
        const card = document.createElement("div");
        card.className = "item-card";

        const heading = document.createElement("h3");
        heading.textContent = item.name;

        const details = [
            ["Type", item.type],
            ["Category", item.category],
            ["Description", item.description],
            ["Location", item.location],
            ["Date", item.date],
            ["Reported by", item.personName]
        ];

        card.appendChild(heading);

        details.forEach(function(detail) {
            const p = document.createElement("p");
            p.textContent = detail[0] + ": " + detail[1];
            card.appendChild(p);
        });

        const status = document.createElement("p");
        status.className = "status";
        status.textContent = item.type + " Item";
        card.appendChild(status);

        const contact = document.createElement("a");
        contact.textContent = "Contact Reporter";
        contact.href = "mailto:" + encodeURIComponent(item.email);
        card.appendChild(contact);

        itemList.appendChild(card);
    });
}

// Filter lost and found items
function filterItems(type) {
    currentFilter = type;
    displayItems();
}

// Search items
search.addEventListener("input", displayItems);

// Display saved items when page opens
displayItems();