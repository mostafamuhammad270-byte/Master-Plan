document.addEventListener("DOMContentLoaded", () => {
  const tickets = [
    {
      id: "#1001",
      subject: "Login Failure on Mobile",
      date: "2023-10-01",
      status: "Open",
    },
    {
      id: "#1002",
      subject: "Payment Gateway Timeout",
      date: "2023-09-28",
      status: "Closed",
    },
    {
      id: "#1003",
      subject: "Update User Profile Error",
      date: "2023-10-02",
      status: "Resolved",
    },
    {
      id: "#1004",
      subject: "Dashboard not loading",
      date: "2023-10-03",
      status: "Assigned",
    },
    {
      id: "#1005",
      subject: "Password Reset Email",
      date: "2023-10-03",
      status: "Pending",
    }, // "Pending" might map to Open or have no button, ensuring logic works
    {
      id: "#1006",
      subject: "Feature Request: Dark Mode",
      date: "2023-09-15",
      status: "Closed",
    },
    {
      id: "#1007",
      subject: "Bug in Export Function",
      date: "2023-10-04",
      status: "Open",
    },
    {
      id: "#1008",
      subject: "Account Suspension Inquiry",
      date: "2023-10-01",
      status: "Resolved",
    },
  ];

  const ticketListContainer = document.getElementById("ticketListContainer");
  const searchInput = document.getElementById("searchInput");
  const filterButtons = document.querySelectorAll(".filter-btn");

  let currentFilter = "All";
  let currentSearch = "";

  function renderTickets() {
    ticketListContainer.innerHTML = "";

    const filteredTickets = tickets.filter((ticket) => {
      const matchesCategory =
        currentFilter === "All" || ticket.status === currentFilter;

      const searchLower = currentSearch.toLowerCase();
      const matchesSearch =
        ticket.subject.toLowerCase().includes(searchLower) ||
        ticket.id.toLowerCase().includes(searchLower);

      return matchesCategory && matchesSearch;
    });

    if (filteredTickets.length === 0) {
      ticketListContainer.innerHTML =
        '<div class="no-results">No tickets found.</div>';
      return;
    }

    filteredTickets.forEach((ticket) => {
      const ticketItem = document.createElement("div");
      ticketItem.classList.add("ticket-item");

      let statusClass = "";
      switch (ticket.status) {
        case "Open":
          statusClass = "status-open";
          break;
        case "Closed":
          statusClass = "status-closed";
          break;
        case "Resolved":
          statusClass = "status-resolved";
          break;
        case "Assigned":
          statusClass = "status-assigned";
          break;
        default:
          statusClass = "status-default";
      }

      ticketItem.innerHTML = `
                <div class="t-id">${ticket.id}</div>
                <div class="t-subject">${ticket.subject}</div>
                <div class="t-date">${ticket.date}</div>
                <div class="t-status"><span class="status-badge ${statusClass}">${ticket.status}</span></div>
            `;

      ticketListContainer.appendChild(ticketItem);
    });
  }

  searchInput.addEventListener("input", (e) => {
    currentSearch = e.target.value;
    renderTickets();
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      currentFilter = btn.getAttribute("data-filter");
      renderTickets();
    });
  });

  renderTickets();
});

function showAssets() {
  document.getElementById("assets-container").style.display = "block";
  document.getElementById("tickets-container").style.display = "none";
  document.getElementById("charts-container").style.display = "none";

  document.getElementById("assetsBtn").classList.add("active");
  document.getElementById("ticketsBtn").classList.remove("active");
  document.getElementById("chartBtn").classList.remove("active");
}

function showTickets() {
  document.getElementById("assets-container").style.display = "none";
  document.getElementById("tickets-container").style.display = "block";
  document.getElementById("charts-container").style.display = "none";

  document.getElementById("ticketsBtn").classList.add("active");
  document.getElementById("assetsBtn").classList.remove("active");
  document.getElementById("chartBtn").classList.remove("active");
}

function showChart() {
  document.getElementById("charts-container").style.display = "block";
  document.getElementById("tickets-container").style.display = "none";
  document.getElementById("assets-container").style.display = "none";

  document.getElementById("chartBtn").classList.add("active");
  document.getElementById("ticketsBtn").classList.remove("active");
  document.getElementById("assetsBtn").classList.remove("active");
}

const ctx1 = document.getElementById("myChart1").getContext("2d");
const ctx2 = document.getElementById("myChart2").getContext("2d");
const labels1 = [
  "Computers",
  "Software",
  "Network Devices",
  "Racks",
  "Enclosures",
  "Monitors",
  "Licenses",
  "Printers",
  "Phones",
];

const backgroundColor1 = [
  "#2563EB", // Blue
  "#16A34A", // Green
  "#F59E0B", // Amber
  "#7C3AED", // Purple
  "#0EA5E9", // Sky
  "#22C55E", // Emerald
  "#F97316", // Orange
  "#EF4444", // Red
  "#64748B", // Slate Gray
];
const labels2 = [
  "All Tickets",
  "Open Tickets",
  "Closed Tickets",
  "Resolved Tickets",
  "Assigned Tickets",
];

const backgroundColor2 = [
  "#2563EB", // Blue
  "#0EA5E9", // Sky

  "#7C3AED", // Purple

  "#16A34A", // Green
  "#F59E0B", // Amber
];

const myChart1 = new Chart(ctx1, {
  type: "bar",
  data: {
    labels: labels1,
    datasets: [
      {
        label: "Assets Statistics",
        data: [4, 15, 3, 37, 19, 28, 6, 34, 18],
        backgroundColor: backgroundColor1,
        borderRadius: 8,
      },
    ],
  },
});

const myChart2 = new Chart(ctx2, {
  type: "doughnut",
  data: {
    labels: labels2,
    datasets: [
      {
        data: [52, 15, 3, 37, 19],
        backgroundColor: backgroundColor2,
        borderRadius: 8,
      },
    ],
  },
});
