// Função principal para alternar entre as abas/seções
function switchTab(tabId) {
    // 1. Encontra todas as seções e botões de navegação
    const sections = document.querySelectorAll('.content-section');
    const tabs = document.querySelectorAll('.nav-tab');
    
    // 2. Remove o estado ativo de todas as seções e abas
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    tabs.forEach(tab => {
        tab.classList.remove('active');
    });
    
    // 3. Ativa a seção e a aba correspondente
    const targetSection = document.getElementById(`section-${tabId}`);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    const targetTab = document.querySelector(`.nav-tab[data-target="${tabId}"]`);
    if (targetTab) {
        targetTab.classList.add('active');
    }
    
    // 4. Rola a página suavemente para o topo ao trocar de aba
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Configura ouvintes de evento após o carregamento da página
document.addEventListener('DOMContentLoaded', () => {
    const tabs = document.querySelectorAll('.nav-tab');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            const target = tab.getAttribute('data-target');
            switchTab(target);
        });
    });
    
    // Suporte para clique no logotipo retornar à aba inicial
    const logo = document.getElementById('nav-logo');
    if (logo) {
        logo.addEventListener('click', (e) => {
            e.preventDefault();
            switchTab('home');
        });
    }
});
