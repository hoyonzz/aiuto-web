// 정리 작업이 만든 것을 불러와 말풍선 문장을 만든다. name은 굵게 보여 줄 앞부분이다
import { apiFetch } from "./api"
import { copula, objectParticle } from "./josa"
import { WEEKDAYS, dueLabel, formatTime, isSameWeek } from "./week"

const MAX_LENGTH = 20

// 긴 글은 앞부분만 보여 준다
function shorten(text) {
    const line = text.trim().replace(/\s+/g, " ")
    return line.length > MAX_LENGTH ? `${line.slice(0, MAX_LENGTH)}…` : line
}

function taskSentence(task, today) {
    const due = dueLabel(task.due_date, today)
    const tail = due ? `. ${due}${copula(due)}` : ""
    return { name: task.title, rest: `${objectParticle(task.title)} 할 일로 적어 뒀어요${tail}` }
}

function scheduleSentence(schedule, today) {
    const start = new Date(schedule.start_at)
    const day = `${WEEKDAYS[start.getDay()]}요일`
    const date = isSameWeek(start, today) ? day : `${start.getMonth() + 1}월 ${start.getDate()}일 ${day}`
    const time = formatTime(start)
    return {
        name: schedule.title,
        rest: `${objectParticle(schedule.title)} 일정으로 적어 뒀어요. ${date} ${time}${copula(time)}`,
    }
}

function memoSentence(memo) {
    return { name: shorten(memo.content), rest: ", 메모로 적어 뒀어요" }
}

const SENTENCES = { task: taskSentence, schedule: scheduleSentence, memo: memoSentence }

export async function describeResult(job) {
    if (job.intent === "research") {
        return { name: "", rest: "찾아보는 일은 아직 못 해요. 이 글은 저장하지 않았어요" }
    }
    // 이미 저장된 뒤라서, 다시 불러오지 못해도 실패로 보지 않는다
    const saved = { name: "", rest: "적어 뒀어요" }
    const sentence = SENTENCES[job.result_ref_type]
    if (!sentence || !job.result_ref_id) return saved
    try {
        const item = await apiFetch(`/api/v1/${job.result_ref_type}s/${job.result_ref_id}`)
        return { ...sentence(item, new Date()), type: job.result_ref_type, item }
    } catch {
        return saved
    }
}
