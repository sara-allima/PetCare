import dayjs from "dayjs"

const form = document.querySelector('form')
const selectedDate = document.getElementById('data')
const petName = document.getElementById('pet-nome')
const ownerName = document.getElementById('dono-nome')

// Data atual (tem que ser com "-" pq é o que o tipo de input "date aceita")
const inputToday = dayjs(new Date()).format('YYYY-MM-DD')

selectedDate.value = inputToday
selectedDate.min = inputToday

form.onsubmit = (event) => {
    event.preventDefault() // Prevenir recarregamento da página quando enviar o forms  
}