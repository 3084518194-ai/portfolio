const toggle = document.getElementById('theme-toggle');
const body = document.body;

toggle.addEventListener('click', () => {
    if (body.classList.contains('dark')) {
        body.classList.remove('dark');
        body.classList.add('light');
        toggle.textContent = '☀️';
    } else {
        body.classList.remove('light');
        body.classList.add('dark');
        toggle.textContent = '🌙';
    }
});

// 默认暗黑模式（更酷）
body.classList.add('dark');
toggle.textContent = '☀️';