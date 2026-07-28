const searchInput = document.getElementById("searchInput");
const fieldFilter = document.getElementById("fieldFilter");
const tableBody = document.getElementById("tableBody");
const resultCount = document.getElementById("resultCount");
const emptyMessage = document.getElementById("emptyMessage");

let services = [];

function populateFieldFilter(data) {
  const fields = [...new Set(data.map((item) => item["안내분야"]))].sort();
  fields.forEach((field) => {
    const option = document.createElement("option");
    option.value = field;
    option.textContent = field;
    fieldFilter.appendChild(option);
  });
}

function renderTable(data) {
  tableBody.innerHTML = "";

  data.forEach((item) => {
    const row = document.createElement("tr");

    const isOnline = item["온라인안내"] === "가능";
    const badgeClass = isOnline ? "online-yes" : "online-no";

    row.innerHTML = `
      <td>${item["서비스명"]}</td>
      <td>${item["안내분야"]}</td>
      <td>${item["소관기관"]}</td>
      <td><span class="badge ${badgeClass}">${item["온라인안내"]}</span></td>
      <td>${item["콜센터"]}</td>
    `;

    tableBody.appendChild(row);
  });

  resultCount.textContent = data.length;
  emptyMessage.hidden = data.length !== 0;
}

function applyFilters() {
  const keyword = searchInput.value.trim().toLowerCase();
  const field = fieldFilter.value;

  const filtered = services.filter((item) => {
    const matchesKeyword = item["서비스명"].toLowerCase().includes(keyword);
    const matchesField = field === "all" || item["안내분야"] === field;
    return matchesKeyword && matchesField;
  });

  renderTable(filtered);
}

async function init() {
  try {
    const response = await fetch("안내서비스_목록.json");
    services = await response.json();

    populateFieldFilter(services);
    renderTable(services);

    searchInput.addEventListener("input", applyFilters);
    fieldFilter.addEventListener("change", applyFilters);
  } catch (error) {
    tableBody.innerHTML = "";
    emptyMessage.hidden = false;
    emptyMessage.textContent = "데이터를 불러오지 못했습니다.";
    console.error(error);
  }
}

init();
