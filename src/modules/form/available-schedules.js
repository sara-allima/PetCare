// Função para mostrar os horários disponíveis
import dayjs from 'dayjs'
import { openingHours } from '../../utils/working-schedules.js'
import { hourClick } from './hours-click.js'

const schedulesContainer = document.getElementsByClassName('slots-grid')

export function hoursLoad() {
    // Percorre todos os horários que o salão fica aberto
    const opening = openingHours.map((hour) => {
        return hour
    })

    // Renderizar os horários
    opening.forEach((hour) => {
        const hourDiv = document.createElement('div')
        hourDiv.classList.add('slot-btn')
        hourDiv.textContent = hour

        // Recupera a hora e transforma em número
        const scheduleHour = Number(hour.split(':')[0])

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

hoursLoad()