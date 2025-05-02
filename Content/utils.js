export function loadContent(elementId, fileName) {
  fetch(fileName)  // Hacer la solicitud del archivo HTML
    .then(response => response.text())  // Convertir la respuesta en texto (HTML)
    .then(data => {
      document.getElementById(elementId).innerHTML = data;  // Insertar el HTML en el contenedor especificado
    })
    .catch(error => {
      console.error(`Error al cargar el contenido de ${fileName}:`, error);  // Mostrar el error si algo falla
    });
}
  