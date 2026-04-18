document.addEventListener('DOMContentLoaded', function() {
    const question = document.querySelectorAll('[data-faq-question]');

    const secaoSobre = document.querySelector('.sobre');
    const alturaSobre = secaoSobre.clientHeight;

    window.addEventListener('scroll', function() {
        const posicaoAtual = window.scrollY;

        if(posicaoAtual < alturaSobre) {
            exibeElementos()
        }else {
            ocultaElementos();
        }
    })



    for(let i = 0; i < question.length; i++) {
        question[i].addEventListener('click', abreOuFechaResposta);
    }


function ocultaElementos() {
    const header = document.querySelector('.header');
    header.classList.add('header--is-hidden');
}

function exibeElementos() {
    const header = document.querySelector('.header');
    header.classList.remove('header--is-hidden');
}

    function abreOuFechaResposta(elemento) {
        const classe = 'faq__questions__item--is-open'
        const elementoPai = elemento.target.parentNode;
        
        elementoPai.classList.toggle(classe);

    }

})