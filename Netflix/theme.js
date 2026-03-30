//função para alternar dark e light mode
function toggleTheme() {
    const body = document.body;
    body.classList.toggle('light-mode');
    //salva preferência do tema no localStorage
    if (body.classList.contains('light-mode')) {
        localStorage.setItem('theme', 'light');
    } else {
        localStorage.setItem('theme', 'dark');
    }
}   

//aplica o tema salvo ao carregar a página
window.onload = function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
    }
};