const form = document.getElementById("formMatricula");
const tabla = document.querySelector("#tablaEstudiantes tbody");
const mensajeError = document.getElementById("mensajeError");
const toast = document.getElementById("toast");

let numeroMatricula = 1;

// Función para mostrar toast
function mostrarToast(texto) {
  toast.textContent = texto;
  toast.className = "toast show";
  setTimeout(() => {
    toast.className = "toast";
  }, 3000);
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  // Obtener valores
  const nombre = document.getElementById("nombre").value.trim();
  const cedula = document.getElementById("cedula").value.trim();
  const fecha = document.getElementById("fecha").value;
  const grado = document.getElementById("grado").value;
  const encargado = document.getElementById("encargado").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const seccion = document.querySelector('input[name="seccion"]:checked');

  // Validar campos obligatorios
  if (!nombre || !cedula || !encargado || !telefono) {
    mensajeError.textContent = "⚠️ Por favor complete todos los campos obligatorios.";
    return;
  }

  mensajeError.textContent = "";

  // Crear fila
  const fila = document.createElement("tr");
  fila.innerHTML = `
    <td>${numeroMatricula++}</td>
    <td>${nombre}</td>
    <td>${cedula}</td>
    <td>${fecha || "-"}</td>
    <td>${grado || "-"}</td>
    <td>${encargado}</td>
    <td>${telefono}</td>
    <td>${correo || "-"}</td>
    <td>${seccion ? seccion.value : "-"}</td>
  `;

  tabla.appendChild(fila);
  form.reset();

  // Mostrar toast
  mostrarToast("✅ Estudiante matriculado correctamente");
});
