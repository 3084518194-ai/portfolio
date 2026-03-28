const toggle = document.getElementById('theme-toggle');
const body = document.body;

// 默认暗黑模式（Apple 风）
let isDark = true;

toggle.addEventListener('click', () => {
    isDark = !isDark;
    if (isDark) {
        body.style.background = '#0a0a0a';
        body.style.color = '#f5f5f7';
        toggle.textContent = '☀️';
    } else {
        body.style.background = '#f5f5f7';
        body.style.color = '#1d1d1f';
        toggle.textContent = '🌙';
    }
});

// 页面加载时确保暗黑
toggle.textContent = '☀️';