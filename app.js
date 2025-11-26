function chiqar() {
    let matn = document.getElementById("fio").value.trim();

    if (!matn) return;

    let arr = matn.split(" ");

    document.getElementById("ism").textContent =  + (arr[0] || "");
    document.getElementById("fam").textContent = + (arr[1] || "");
    document.getElementById("otasini").textContent = + (arr[2] || "");
}