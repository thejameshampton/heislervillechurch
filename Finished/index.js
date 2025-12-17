const arrow = document.getElementById('arrow');

document.addEventListener('scroll', function() {
    arrow.addEventListener('animationiteration', () =>  arrow.style.animation = 'none');
    // arrow.style.opacity = '0';
})