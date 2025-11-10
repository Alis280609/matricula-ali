document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const errorMsg = document.getElementById("error");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const usuario = document.getElementById("usuario").value.trim();
    const password = document.getElementById("password").value.trim();

    // Usuario de prueba (puedes cambiarlo)
    const usuarioValido = "admin";
    const passwordValida = "1234";

    if (usuario === "" || password === "") {
      errorMsg.textContent = "Por favor, complete todos los campos.";
      return;
    }

    if (usuario === usuarioValido && password === passwordValida) {
      errorMsg.textContent = "";
      // Redirige a la página de matrícula
      window.location.href = "matricula.html";
    } else {
      errorMsg.textContent = "Usuario o contraseña incorrectos.";
    }
  });
});
