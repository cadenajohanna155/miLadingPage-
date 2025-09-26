// Validación del formulario
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();
  let nombre = document.getElementById("nombre").value;
  let correo = document.getElementById("correo").value;
  
  if (nombre.length < 3) {
    alert("El nombre debe tener al menos 3 caracteres.");
    return;
  }
  if (correo === "") {
    alert("Por favor ingresa tu correo.");
    return;
  }
  alert("Formulario enviado correctamente. ¡Gracias por contactarnos!");
});

// Mostrar/ocultar consejo extra
document.getElementById("btn-mostrar").addEventListener("click", function() {
  let extra = document.getElementById("extra");
  extra.classList.toggle("oculto");
});