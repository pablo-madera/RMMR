import * as utils from './Content/utils.js';

document.addEventListener('DOMContentLoaded', function () {
    utils.loadContent('header', './Content/header.html')
    utils.loadContent('navbar', './Content/navbar.html');  // Cargar el navbar
    utils.loadContent('footer', './Content/footer.html');  // Cargar el footer

});
