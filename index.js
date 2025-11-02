const accordionItems = document.querySelectorAll('.accordion-item');
const accordion = document.querySelector('.accordion');




accordion.addEventListener('click', (e) => {
    e.stopPropagation();
});

accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    const content = item.querySelector('.accordion-content');


    header.addEventListener('click', () => {
        const openitem = document.querySelector('.accordion-item.active');

        if (openitem && openitem !== item) {
            openitem.classList.remove('active');
        }

        item.classList.toggle('active');

    });


    header.addEventListener('mouseenter', () => {
        if (item.classList.contains('active')) return;
        content.classList.remove('animation'); 
        void content.offsetWidth;           
        content.classList.add('animation');
    });


});
document.body.addEventListener('click', () => {
    accordionItems.forEach(item => item.classList.remove('active'));
});