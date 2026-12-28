import { objectParticle } from "../josa"

// AI가 분류한 값(intent)마다 보여줄 문장
const MESSAGES = {
    task: "할 일로 정리했어요",
    schedule: "일정으로 정리했어요",
    memo: "메모로 적어 뒀어요",
}
const MAX_LENGTH = 20

// 긴 글은 앞부분만 보여 준다
function shorten(text) {
    const line = text.trim().replace(/\s+/g, " ")
    return line.length > MAX_LENGTH ? `${line.slice(0, MAX_LENGTH)}…` : line
}

function ResultCard({ text, result }) {
    if (result.status === "FAILED") {
        return <p className="result" role="status">정리하지 못했어요. 잠시 후 다시 적어 주세요.</p>
    }
    if (!MESSAGES[result.intent]) {
        return <p className="result" role="status">찾아보는 일은 아직 못 해요. 이 글은 저장하지 않았어요.</p>
    }

    const what = shorten(text)
    return (
        <p className="result" role="status">
            <b>{what}</b>{objectParticle(what)} {MESSAGES[result.intent]}
        </p>
    )
}

export default ResultCard
