
let tables = [
    { id: 1, seats: 2, isEmpty: true },
    { id: 2, seats: 4, isEmpty: false },
    { id: 3, seats: 6, isEmpty: true },
    { id: 4, seats: 2, isEmpty: true },
    { id: 5, seats: 4, isEmpty: false },
    { id: 6, seats: 8, isEmpty: true },
    { id: 7, seats: 4, isEmpty: false },
    { id: 8, seats: 6, isEmpty: true },
    { id: 9, seats: 2, isEmpty: true },
    { id: 10, seats: 4, isEmpty: false },
    { id: 11, seats: 6, isEmpty: true },
    { id: 12, seats: 8, isEmpty: true }
];

function updateDashboard() {
    const total = tables.length;
    const available = tables.filter(t => t.isEmpty).length;
    const occupied = total - available;
    const seats = tables.reduce((sum, t) => sum + t.seats, 0);

    document.getElementById("totalTables").innerText = total;
    document.getElementById("availableTables").innerText = available;
    document.getElementById("occupiedTables").innerText = occupied;
    document.getElementById("totalSeats").innerText = seats;
}

function renderTables() {
    const grid = document.getElementById("tableGrid");
    const search = document.getElementById("searchInput").value;
    const filter = document.getElementById("filterStatus").value;

    grid.innerHTML = "";

    const filteredTables = tables.filter(table => {
        const matchesSearch = String(table.id).includes(search);

        const matchesFilter =
            filter === "all" ||
            (filter === "empty" && table.isEmpty) ||
            (filter === "occupied" && !table.isEmpty);

        return matchesSearch && matchesFilter;
    });

    filteredTables.forEach(table => {
        const card = document.createElement("div");

        card.className = "table-card " +
            (table.isEmpty ? "empty" : "occupied");

        card.innerHTML = `
            <div class="table-title">
                Table ${table.id}
            </div>

            <div class="table-seats">
                🪑 ${table.seats} Seats
            </div>

            <div class="table-status">
                ${table.isEmpty ? "AVAILABLE" : "OCCUPIED"}
            </div>
        `;

        card.onclick = function() {
            table.isEmpty = !table.isEmpty;

            document.getElementById("statusText").innerText =
                `Table ${table.id} status changed to ${
                    table.isEmpty ? "Available" : "Occupied"
                }.`;

            renderTables();
        };

        grid.appendChild(card);
    });

    if (filteredTables.length === 0) {
        grid.innerHTML = "<p>No tables found.</p>";
    }

    updateDashboard();
}

function resetTables() {
    tables = [
        { id: 1, seats: 2, isEmpty: true },
        { id: 2, seats: 4, isEmpty: false },
        { id: 3, seats: 6, isEmpty: true },
        { id: 4, seats: 2, isEmpty: true },
        { id: 5, seats: 4, isEmpty: false },
        { id: 6, seats: 8, isEmpty: true },
        { id: 7, seats: 4, isEmpty: false },
        { id: 8, seats: 6, isEmpty: true },
        { id: 9, seats: 2, isEmpty: true },
        { id: 10, seats: 4, isEmpty: false },
        { id: 11, seats: 6, isEmpty: true },
        { id: 12, seats: 8, isEmpty: true }
    ];

    document.getElementById("searchInput").value = "";
    document.getElementById("filterStatus").value = "all";
    document.getElementById("statusText").innerText =
        "Table information has been refreshed.";

    renderTables();
}


document.getElementById("searchInput")
    .addEventListener("input", renderTables);

document.getElementById("filterStatus")
    .addEventListener("change", renderTables);


document.addEventListener("DOMContentLoaded", renderTables);