// 고치기 시트의 값과 요청을 만든다. type은 "schedule" | "task" | "memo"
import { objectParticle } from "./josa"
import { parseDateText, toDateText } from "./week"

export const KINDS = {
    schedule: { label: "일정", path: "schedules", pronoun: "이 일정을" },
    task: { label: "할 일", path: "tasks", pronoun: "이 할 일을" },
    memo: { label: "메모", path: "memos", pronoun: "이 메모를" },
}

export const TITLE_MAX = 255
export const MEMO_MAX = 2000
const DELETE_TITLE_MAX = 20

// 카드와 말풍선이 같은 것을 가리키는지 알기 위한 값
export function itemKey(type, id) {
    return `${type}:${id}`
}

// 시트를 열 때 칸에 채울 값. shortTitle은 긴 메모를 일정·할 일로 바꿀 때 새로 적는 제목이다
export function initialValues(type, item) {
    const values = { kind: type, text: "", shortTitle: "", date: "", time: "", dateFilled: false }
    if (type === "memo") {
        return { ...values, text: item.content }
    }
    values.text = item.title
    values.shortTitle = item.title
    if (type === "task") {
        values.date = item.due_date ?? ""
    } else {
        const start = new Date(item.start_at)
        values.date = toDateText(start)
        values.time = `${String(start.getHours()).padStart(2, "0")}:${String(start.getMinutes()).padStart(2, "0")}`
    }
    return values
}

// 종류를 바꾼 값. 일정은 날짜가 꼭 필요해서, 비어 있으면 오늘로 채워 두고 고치게 한다.
// 채워 둔 날짜를 그대로 둔 채 할 일로 돌아가면 마감이 멋대로 생기지 않게 다시 비운다
export function changeKind(values, kind) {
    if (kind === "schedule" && values.date === "") {
        return { kind, date: toDateText(new Date()), dateFilled: true }
    }
    if (kind !== "schedule" && values.dateFilled) {
        return { kind, date: "", dateFilled: false }
    }
    return { kind }
}

// 일정·할 일인데 내용이 제목으로 쓸 수 없게 길거나 여러 줄인지
export function needsNewTitle(values) {
    return values.kind !== "memo" && (values.text.includes("\n") || values.text.length > TITLE_MAX)
}

export function titleOf(values) {
    return needsNewTitle(values) ? values.shortTitle : values.text
}

export function canSave(values) {
    if (values.kind === "memo") {
        return values.text.trim() !== "" && values.text.length <= MEMO_MAX
    }
    if (titleOf(values).trim() === "") return false
    return values.kind === "task" || (values.date !== "" && values.time !== "")
}

// 고른 날짜와 시간을 현지 시각으로 만든다
function toStartAt(values) {
    const date = parseDateText(values.date)
    const [hour, minute] = values.time.split(":").map(Number)
    date.setHours(hour, minute)
    return date.toISOString()
}

// 종류가 그대로일 때 보낼, 바뀐 값만 담은 본문
function changedFields(type, before, values) {
    if (type === "memo") {
        return values.text === before.text ? {} : { content: values.text }
    }
    const body = {}
    if (titleOf(values) !== titleOf(before)) body.title = titleOf(values).trim()
    if (type === "task") {
        if (values.date !== before.date) body.due_date = values.date || null
    } else if (values.date !== before.date || values.time !== before.time) {
        body.start_at = toStartAt(values)
    }
    return body
}

// 종류를 바꿀 때의 본문. 할 일의 due_date는 비웠어도 null로 꼭 보낸다
function convertBody(values) {
    if (values.kind === "memo") return { to: "memo", content: values.text }
    const title = titleOf(values).trim()
    if (values.kind === "task") return { to: "task", title, due_date: values.date || null }
    return { to: "schedule", title, start_at: toStartAt(values) }
}

// 저장할 때 보낼 요청. 바뀐 것이 없으면 null
export function saveRequest(type, item, values) {
    const url = `/api/v1/${KINDS[type].path}/${item.id}`
    if (values.kind !== type) {
        return { url: `${url}/convert`, method: "POST", body: convertBody(values) }
    }
    const body = changedFields(type, initialValues(type, item), values)
    return Object.keys(body).length === 0 ? null : { url, method: "PATCH", body }
}

// 지우기 확인 문구. 저장돼 있는 제목을 쓰고, 조사를 고를 수 없거나 길면 "이 일정을"처럼 쓴다
export function deleteQuestion(type, item) {
    const title = item.title ?? ""
    const particle = title ? objectParticle(title) : ","
    if (type === "memo" || title.length > DELETE_TITLE_MAX || particle === ",") {
        return `${KINDS[type].pronoun} 지울까요?`
    }
    return `${title}${particle} 지울까요?`
}
