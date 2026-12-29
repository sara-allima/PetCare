// Aplicando estilização para o momento de click no horário

export function hourClick() {
    // Seleciona todos os elementos válidos
    const hours = document.querySelectorAll('.abled')

    // Adiciona a estilização quando um elemento é clicado
    hours.forEach(( available ) => {
        available.addEventListener('click', () => {
            hours.forEach(( hour ) => {
                // Quando um elemento é clicado, se outro já está com a estilização de "selecionado", essa outra estilização é removida
                hour.classList.remove('selected')
            })

            available.classList.add('selected')
        })
    })
}