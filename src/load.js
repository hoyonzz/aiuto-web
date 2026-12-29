// 여러 화면이 함께 쓰는 목록 불러오기. 서버는 한 번에 100개까지 준다
import { apiFetch } from "./api"
import { toDateText } from "./week"

const PAGE_SIZE = 100

// path의 목록을 끝까지 나눠 받는다
export async function loadAll(path) {
    const joiner = path.includes("?") ? "&" : "?"
    const items = []
    let page
    do {
        page = await apiFetch(`${path}${joiner}limit=${PAGE_SIZE}&offset=${items.length}`)
        items.push(...page)
    } while (page.length === PAGE_SIZE)
    return items
}

// from 0시부터 to 0시 전까지의 일정
export function loadSchedules(from, to) {
    const params = new URLSearchParams({ start_from: from.toISOString(), start_to: to.toISOString() })
    return loadAll(`/api/v1/schedules?${params}`)
}

// 마감이 from부터 to까지("YYYY-MM-DD", 둘 다 포함)인 할 일
export function loadDueTasks(from, to) {
    return loadAll(`/api/v1/tasks?due_from=${from}&due_to=${to}`)
}

// 서버가 준 시각이 현지 날짜로 그 기간에 드는지
export function isInRange(isoText, from, to) {
    const date = toDateText(new Date(isoText))
    return date >= from && date <= to
}
