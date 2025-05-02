export function loadId(elementId, fileName) {
  fetch(fileName)  // Hacer la solicitud del archivo HTML
    .then(response => response.text())  // Convertir la respuesta en texto (HTML)
    .then(data => {
      document.getElementById(elementId).innerHTML = data;  // Insertar el HTML en el contenedor especificado
    })
    .catch(error => {
      console.error(`Error al cargar el contenido de ${fileName}:`, error);  // Mostrar el error si algo falla
    });
}

export function loadClass(elementClass, fileName) {
  fetch(fileName)
    .then(response => response.text())
    .then(data => {
      const elements = document.querySelectorAll(`.${elementClass}`); // Seleccionar todos los elementos con la clase
      elements.forEach(el => {
        el.innerHTML = data; // Insertar el HTML en cada uno
      });
    })
    .catch(error => {
      console.error(`Error al cargar el contenido de ${fileName}:`, error);
    });
}
