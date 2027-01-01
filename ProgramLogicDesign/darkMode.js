const themeToggle = document.getElementById('theme-toggle');

if (themeToggle) {
  const updateLabel = () => {
    const isDark = document.documentElement.classList.contains('dark');
    themeToggle.textContent = isDark ? '☀️ Light' : '🌙 Dark';
    themeToggle.setAttribute('aria-pressed', String(isDark));
  };

  updateLabel();

  themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    const isDark = document.documentElement.classList.contains('dark');
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch (e) {
      // Ignore storage errors in strict privacy mode
    }
    updateLabel();
  });
}
