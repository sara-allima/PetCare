// Função para mostrar os horários disponíveis
import dayjs from 'dayjs'
import { openingHours } from '../../utils/working-schedules.js'
import { hourClick } from './hours-click.js'

const schedulesContainer = document.getElementsByClassName('slots-grid')

export function hoursLoad({ date }) {
    // Percorre todos os horários que o salão fica aberto
    const opening = openingHours.map((hour) => {
        // Recupera a hora e transforma em número
        const scheduleHour = Number(hour.split(':')[0])

        // Adiciona hora na data e verifica se hora está no passado
        const isHourPast = dayjs(date).add(scheduleHour, 'hour').isBefore(dayjs())
        const available = !isHourPast

        return {
            hour,
            available,
            scheduleHour
        }
    })

    // Renderizar os horários
    opening.forEach(({ hour, available, scheduleHour }) => {
        const hourDiv = document.createElement('div')
        hourDiv.classList.add('slot-btn')
        hourDiv.textContent = hour

        // Essa classe é responsável por dizer qual botão poderá ser clicado
        hourDiv.classList.add(available ? 'abled' : 'disabled')


        if (scheduleHour <= 11) { // Verifica hora e coloca na parte da Manhã
            schedulesContainer[0].append(hourDiv)
        } else if (scheduleHour >= 12 && scheduleHour <= 17) { // Verifica hora e coloca na parte da Tarde
            schedulesContainer[1].append(hourDiv)
        } else { // Verifica hora e coloca na parte da Noite
            schedulesContainer[2].append(hourDiv)
        }
    })

    // Adicionando evento de click dinâmico nos horários
    hourClick()
}

const selectedDay = document.getElementById('data')
const date = selectedDay.value

hoursLoad({ date })