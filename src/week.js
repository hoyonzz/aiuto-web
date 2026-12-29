// 주간 화면에서 쓰는 날짜 계산과 문구. 모두 브라우저의 현지 시각으로 계산한다.
export const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"]

const HOLIDAYS = ["01-01", "03-01", "05-05", "06-06", "08-15", "10-03", "10-09", "12-25"]
const ORDINALS = ["첫째", "둘째", "셋째", "넷째"]
const COUNT_WORDS = ["한", "두", "세", "네", "다섯", "여섯", "일곱", "여덟", "아홉", "열"]
const MONTH_TITLES = [
    "첫 장은 언제나 설레죠",
    "짧아서 더 아까운 달이에요",
    "슬슬 기지개를 켜 봐요",
    "꽃을 자주 보며 편안하게 지내요",
    "고마운 사람이 많은 달이에요",
    "어느새 한 해의 가운데예요",
    "절반을 잘 지나왔으니 천천히 쉬어 가요",
    "더운 날엔 무리하지 말아요",
    "저녁 바람이 달라졌어요",
    "걷기 좋은 날이 많아요",
    "따뜻한 게 생각나는 달이에요",
    "마지막 장까지 잘 왔어요",
]

// 연·월·일로 "YYYY-MM-DD" 글자를 만든다. 날짜끼리는 이 글자로 비교한다
export function toDateText(date) {
    const month = String(date.getMonth() + 1).padStart(2, "0")
    const day = String(date.getDate()).padStart(2, "0")
    return `${date.getFullYear()}-${month}-${day}`
}

export function parseDateText(text) {
    const [year, month, day] = text.split("-").map(Number)
    return new Date(year, month - 1, day)
}

export function addDays(date, days) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)
}

// 그 주의 일요일 0시
export function startOfWeek(date) {
    return addDays(date, -date.getDay())
}

export function isSameWeek(a, b) {
    return toDateText(startOfWeek(a)) === toDateText(startOfWeek(b))
}

export function isHoliday(date) {
    return date.getDay() === 0 || HOLIDAYS.includes(toDateText(date).slice(5))
}

// "12월 첫째 주", "12월 마지막 주". 올해가 아니면 앞에 연도를 붙인다
export function weekName(weekStart, today) {
    const isLast = addDays(weekStart, 7).getMonth() !== weekStart.getMonth()
    const order = isLast ? "마지막" : ORDINALS[Math.ceil(weekStart.getDate() / 7) - 1]
    const year = weekStart.getFullYear() === today.getFullYear() ? "" : `${weekStart.getFullYear()}년 `
    return `${year}${weekStart.getMonth() + 1}월 ${order} 주`
}

// "오전 9시", "오후 6시 30분"
export function formatTime(date) {
    const hour = date.getHours()
    const minute = date.getMinutes()
    const ampm = hour < 12 ? "오전" : "오후"
    const hour12 = hour % 12 === 0 ? 12 : hour % 12
    return minute === 0 ? `${ampm} ${hour12}시` : `${ampm} ${hour12}시 ${minute}분`
}

// 할 일의 마감 표시. dueText는 "YYYY-MM-DD" 또는 null
export function dueLabel(dueText, today) {
    if (!dueText) return ""
    const todayText = toDateText(today)
    if (dueText === todayText) return "오늘까지"

    const due = parseDateText(dueText)
    const monthDay = `${due.getMonth() + 1}월 ${due.getDate()}일`
    if (dueText < todayText) return monthDay
    if (isSameWeek(due, today)) return `${WEEKDAYS[due.getDay()]}요일까지`
    return `${monthDay}까지`
}

// 카드의 마감 표시. 앞으로의 날에는 남은 날수를 붙인다. 지난 날은 날짜만 쓴다
export function dueBadge(dueText, today) {
    const label = dueLabel(dueText, today)
    const todayText = toDateText(today)
    if (!dueText || dueText <= todayText) return label
    const days = Math.round((parseDateText(dueText) - parseDateText(todayText)) / 86400000)
    return `${label} · D-${days}`
}

// 그 달의 한마디
export function monthPhrase(date) {
    return MONTH_TITLES[date.getMonth()]
}

// 머리말 제목. 위에서부터 먼저 맞는 것을 쓴다
export function weekTitle(weekStart, schedules, tasks) {
    const lastDay = addDays(weekStart, 6)
    // 12월 31일이 든 주: 해를 넘기거나, 토요일이 31일
    const hasNewYearsEve =
        lastDay.getFullYear() !== weekStart.getFullYear() || toDateText(lastDay).slice(5) === "12-31"
    if (hasNewYearsEve) return "올해의 마지막 주예요"
    if (weekStart.getMonth() === 0 && weekStart.getDate() <= 7) return "새해 첫 주예요"
    if (tasks.length > 0 && tasks.every((task) => task.status === "DONE")) return "이번 주도 잘 챙겼어요"
    if (schedules.length >= 5) return "약속이 많은 주예요"
    if (schedules.length === 0 && tasks.length === 0) return "비어 있는 주예요"
    return monthPhrase(weekStart)
}

// "두 개", "여덟 장". 열까지는 우리말, 그 뒤는 숫자
export function countText(count, unit = "개") {
    return count <= COUNT_WORDS.length ? `${COUNT_WORDS[count - 1]} ${unit}` : `${count}${unit}`
}

// "일정 두 개, 할 일 두 개". 할 일은 안 끝난 것만 센다
export function countLine(schedules, tasks) {
    if (schedules.length === 0 && tasks.length === 0) return "아직 비어 있어요"
    const open = tasks.filter((task) => task.status !== "DONE").length
    const parts = []
    if (schedules.length > 0) parts.push(`일정 ${countText(schedules.length)}`)
    if (open > 0) parts.push(`할 일 ${countText(open)}`)
    return parts.join(", ")
}
