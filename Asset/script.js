async function getData() {
    let response = await axios.get("https://jsonplaceholder.typicode.com/users");
    let data = response.data
    console.table(data[4])
}

getData();
async function fetchData() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await response.json(); renderTable(data);
    }
    catch (error) {
        console.error("Error fetching data:", error);
    }
}
fetchData();
function renderTable(data) {
    const tableBody = document.getElementById("table-body");
    tableBody.innerHTML = ""
    data.forEach(user => {
        const tr = document.createElement("tr");
        ["id","name","email","phone",""].forEach(key => {
            const td = document.createElement("td");
            td.textContent = user[key];
            tr.appendChild(td);
                }

        );
        tableBody.appendChild(tr);
    }

    )
}