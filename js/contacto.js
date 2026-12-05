const formularioContacto = document.getElementById("formulario-contacto");
const nombreContacto = document.getElementById("nombre");
const mensajeContacto = document.getElementById("mensaje");
const resultadoContacto = document.getElementById("resultado-contacto");

for (const campo of [nombreContacto, mensajeContacto]) {
  campo.addEventListener("input", () => campo.setCustomValidity(""));
}

formularioContacto.addEventListener("input", () => {
  resultadoContacto.hidden = true;
});

formularioContacto.addEventListener("submit", (event) => {
  event.preventDefault();

  for (const campo of [nombreContacto, mensajeContacto]) {
    campo.setCustomValidity(campo.value.trim() ? "" : "Completa este campo con texto.");
  }

  if (!formularioContacto.reportValidity()) return;

  resultadoContacto.textContent = `Gracias, ${nombreContacto.value.trim()}. La demostración se completó correctamente. Tu mensaje no se ha enviado ni guardado.`;
  resultadoContacto.hidden = false;
});
