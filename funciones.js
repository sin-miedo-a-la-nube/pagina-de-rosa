// LO QUE DICE EL BOTÓN: cambia solo el texto que está entre las comillas
const mensaje = "Hoy hay pastel de chocolate";

// De aquí para abajo no hace falta cambiar nada
document.getElementById("boton").addEventListener("click", function () {
  document.getElementById("mensaje").textContent = mensaje;
});
