// pide todos los elementos que tengan la clase .faq-item , devuelve una lista y la guarda en items
const items = document.querySelectorAll('.faq-item') 

// NodeList esun método que repite algo en específico para cada elemento 
items.forEach(item => {
    const button= item.querySelector('.faq-question');
    const icon = item.querySelector('.faq-question img');
    button.addEventListener('click', () => {
        item.classList.toggle('open');
    

    if(item.classList.contains('open')){
        icon.src= './assets/images/icon-minus.svg'
    }else {
        icon.src= './assets/images/icon-plus.svg'
    }
    })

})