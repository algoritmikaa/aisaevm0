(function () {
    var html = document.documentElement;
    var toggle = document.getElementById('themeToggle');

    var saved = localStorage.getItem('algoritmika-theme');
    if (saved) {
        html.setAttribute('data-theme', saved);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        html.setAttribute('data-theme', 'dark');
    }

    if (toggle) {
        toggle.addEventListener('click', function () {
            var next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            html.setAttribute('data-theme', next);
            localStorage.setItem('algoritmika-theme', next);
        });
    }
})();
