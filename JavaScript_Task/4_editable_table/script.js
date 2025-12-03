let addBtn = document.getElementById("addBtn");
let table = document.getElementById("studentTable");

let nameInput = document.getElementById("name");
let rollInput = document.getElementById("roll");
let deptInput = document.getElementById("dept");

addBtn.onclick = function () {

    let name = nameInput.value;
    let roll = rollInput.value;
    let dept = deptInput.value;

    if (name === "" || roll === "" || dept === "") {
        alert("Please fill all fields!");
        return;
    }

    let row = document.createElement("tr");

    row.innerHTML = `
        <td>${name}</td>
        <td>${roll}</td>
        <td>${dept}</td>
    `;

    table.appendChild(row);

    nameInput.value = "";
    rollInput.value = "";
    deptInput.value = "";
};


