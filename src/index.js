// CSS
import './styles/styles.css'

// DayJS
import dayjs from 'dayjs'
import 'dayjs/locale/pt-br'
dayjs.locale('pt-br')

console.log('Data atual:', dayjs().format('DD/MM/YYYY'))
console.log('Horário atual:', dayjs().format('HH:mm'))