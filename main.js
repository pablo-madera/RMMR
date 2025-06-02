import * as utils from './Content/utils.js';

document.addEventListener('DOMContentLoaded', function () {
    utils.loadId('header', './Content/header.html')
    utils.loadId('navbar', './Content/navbar.html');  // Cargar el navbar
    utils.loadId('footer', './Content/footer.html');  // Cargar el footer
    utils.loadId('telefono', './Content/telefono.html');
    utils.loadId('email', './Content/email.html');
    utils.loadId('index_main', './Content/index_main.html');
});

document.addEventListener('DOMContentLoaded', function () {
    utils.loadClass('header', './Content/header.html')
    utils.loadClass('navbar', './Content/navbar.html');  // Cargar el navbar
    utils.loadClass('footer', './Content/footer.html');  // Cargar el footer
    utils.loadClass('telefono', './Content/telefono.html');
    utils.loadClass('email', './Content/email.html');
    utils.loadClass('direccion', './Content/direccion.html');
});
