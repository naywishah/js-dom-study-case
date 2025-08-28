document.querySelector("form").onsubmit = function (event) {
    const listulasan = document.getElementById("list-ulasan");
    const pengguna = document.getElementById("username").value;
    const namafilm = document.getElementById("namafilm").value;
    const ulasan = document.getElementById("ulasan").value;
    
    const isiulasan = document.createElement("p");
    isiulasan.textContent = `${pengguna} - ${namafilm} - ${ulasan}`;
    listulasan.appendChild(isiulasan);

    document.forms["ulasfilm"].reset();

    event.preventDefault();
}
