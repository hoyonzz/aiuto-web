// 하루를 가리키는 이름과 일간 머리말 문구
import { WEEKDAYS, countLine, countText } from "./week"

const SHORT_TITLE = 10
// 띄어쓰기 없이 이보다 길면 좁은 화면에서 제목이 세 줄이 되어 잘린다
const SHORT_WORD = 6
const MANY_TASKS = 5

// "12월 31일 목요일"
export function monthDayName(date) {
    return `${date.getMonth() + 1}월 ${date.getDate()}일 ${WEEKDAYS[date.getDay()]}요일`
}

// 올해가 아니면 앞에 연도를 붙인다
export function dayName(date, today) {
    const year = date.getFullYear() === today.getFullYear() ? "" : `${date.getFullYear()}년 `
    return year + monthDayName(date)
}

// "하나", "두 개"
export function amount(count) {
    return count === 1 ? "하나" : countText(count)
}

// 제목 문장에 넣을 수 있는 길이인지
function fitsTitle(title) {
    return title.length <= SHORT_TITLE && title.split(/\s+/).every((word) => word.length <= SHORT_WORD)
}

// 오늘의 제목. 위에서부터 먼저 맞는 것. tasks는 "할 일", someday는 "시간이 나면"
export function todayTitle(schedules, tasks, someday) {
    if (schedules.length > 0) return `오늘 일정은 ${amount(schedules.length)}예요`
    const open = tasks.filter((task) => task.status !== "DONE")
    if (tasks.length > 0 && open.length === 0) return "다 했어요. 편히 쉬어요"
    if (open.length >= MANY_TASKS) return "할 일이 많은 날, 하나씩 해요"
    if (open.length === 1) {
        const { title } = open[0]
        return fitsTitle(title) ? `오늘은 ${title} 하나예요` : "오늘 할 일은 하나예요"
    }
    if (open.length > 1) return `오늘 할 일은 ${amount(open.length)}예요`
    return someday.length > 0 ? "오늘 꼭 할 일은 없어요" : "적어 둔 일이 없는 날이에요"
}

// 다른 날의 제목. 그날의 기록이라 끝낸 일도 센다
export function otherDayTitle(schedules, tasks) {
    if (schedules.length > 0) return `일정이 ${amount(schedules.length)} 있어요`
    if (tasks.length > 0) return `할 일이 ${amount(tasks.length)} 있어요`
    return "적어 둔 일이 없는 날이에요"
}

// 개수 줄은 주간과 같다. "시간이 나면"은 세지 않고, 그것만 있는 날은 비워 둔다
export function daySummary(schedules, tasks, someday) {
    if (schedules.length === 0 && tasks.length === 0 && someday.length > 0) return ""
    return countLine(schedules, tasks)
}
