window.addEventListener('load', function () {
    setBodyLoaded();
    initMobileMenu();
});

function setBodyLoaded() {
    var body = document.getElementsByTagName('body')[0];
    body.classList.add('loaded');
}

function initMobileMenu() {
    var menuButton = document.getElementById('menuButton');
    var menuContainer = document.getElementById('menuContainer');
    var menuLinks = menuContainer.querySelectorAll('a');

    function closeMenu() {
        menuButton.classList.remove('active');
        menuContainer.classList.remove('active');
        document.body.classList.remove('menu_open');
        menuButton.setAttribute('aria-expanded', 'false');
    }

    menuButton.addEventListener('click', function () {
        var isOpen = menuButton.classList.toggle('active');

        menuContainer.classList.toggle('active', isOpen);
        document.body.classList.toggle('menu_open', isOpen);
        menuButton.setAttribute('aria-expanded', String(isOpen));
    });

    menuLinks.forEach(function (link) {
        link.addEventListener('click', closeMenu);
    });

    window.addEventListener('resize', function () {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });
}