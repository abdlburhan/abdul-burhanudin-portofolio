const links = document.querySelectorAll('nav a');

links.forEach(link => {
    link.addEventListener('mouseover', () => {
        link.style.transform = 'translateY(-3px)';
    });
    link.addEventListener('mouseout', () => {
        link.style.transform = 'translateY(0)';
    });
});
