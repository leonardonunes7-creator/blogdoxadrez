document.addEventListener('DOMContentLoaded', () => {
    
    const readMoreLinks = document.querySelectorAll('.read-more');
    
    readMoreLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault(); 
            alert('Você clicou em Ler Mais! Esta função levaria você para o artigo completo.');
        });
    });

    
    const searchForm = document.querySelector('.search-form');
    
    searchForm.addEventListener('submit', (event) => {
        event.preventDefault(); 
        const searchTerm = event.target.querySelector('input').value;
        if (searchTerm) {
            alert(`Pesquisando por: "${searchTerm}".`);
        } else {
            alert('Digite algo para buscar!');
        }
    });
});