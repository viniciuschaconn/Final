function login() {
    let user = document.getElementById("user").value;
    let pass = document.getElementById("pass").value;

    if (user === "admin" && pass === "123") {
        window.open("pagina.html", "_blank"); // abre em nova aba
    } else {
        alert("Usuário ou senha incorretos!");
    }
}