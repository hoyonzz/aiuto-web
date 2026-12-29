// 월간 화면의 날짜 계산과 문구. month는 "YYYY-MM"
import { addDays, countText, parseDateText, startOfWeek, toDateText } from "./week"
import { amount, monthDayName } from "./day"

export function parseMonthText(month) {
    return parseDateText(`${month}-01`)
}

export function shiftMonth(month, step) {
    const first = parseMonthText(month)
    return toDateText(new Date(first.getFullYear(), first.getMonth() + step, 1)).slice(0, 7)
}

// 달력에 보이는 날. 일요일부터 시작해 앞뒤 달의 날로 주를 채운다
export function monthCells(month) {
    const first = parseMonthText(month)
    const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()
    const total = Math.ceil((first.getDay() + days) / 7) * 7
    const start = startOfWeek(first)
    return Array.from({ length: total }, (_, i) => addDays(start, i))
}

// 그날의 일정과 할 일. 일정은 서버가 준 시각 순서, 할 일은 안 끝난 것이 먼저
export function dayItems(dateText, schedules, tasks) {
    return {
        schedules: schedules.filter((schedule) => toDateText(new Date(schedule.start_at)) === dateText),
        tasks: tasks
            .filter((task) => task.due_date === dateText)
            .sort((a, b) => (a.status === "DONE") - (b.status === "DONE")),
    }
}

// "12월 31일 목요일, 일정 한 개, 할 일 두 개"
export function cellLabel(date, items) {
    const parts = [monthDayName(date)]
    if (items.schedules.length > 0) parts.push(`일정 ${countText(items.schedules.length)}`)
    if (items.tasks.length > 0) parts.push(`할 일 ${countText(items.tasks.length)}`)
    return parts.join(", ")
}

// 이번 달은 남은 일정, 다른 달은 그 달의 일정 수. 앞뒤 달의 날은 세지 않는다
export function monthSummary(month, schedules, today) {
    const inMonth = schedules.filter((schedule) => toDateText(new Date(schedule.start_at)).startsWith(month))
    if (toDateText(today).startsWith(month)) {
        const left = inMonth.filter((schedule) => new Date(schedule.start_at) >= today).length
        if (left > 0) return `이번 달 일정은 ${amount(left)} 남았어요`
        return inMonth.length > 0 ? "이번 달 남은 일정은 없어요" : "이번 달 일정은 없어요"
    }
    return inMonth.length > 0 ? `이 달 일정은 ${amount(inMonth.length)}예요` : "이 달 일정은 없어요"
}
