document.querySelector("form").onsubmit = function (event) {
    const listulasan = document.getElementById("list-ulasan");
    const pengguna = document.getElementById("username").value;
    const namafilm = document.getElementById("namafilm").value;
    const ulasan = document.getElementById("ulasan").value;
    
    const isiulasan = document.createElement("div");
    isiulasan.innerHTML = `
        <h1>${pengguna}</h1>
        <p>${namafilm}</p>
        <p>${ulasan}</p>
    `;
    isiulasan.classList.add("ulasan-card");
    listulasan.appendChild(isiulasan);

    

    document.forms["ulasfilm"].reset();

    event.preventDefault();
}
