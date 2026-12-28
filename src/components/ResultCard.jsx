// AI가 분류한 값(intent)마다 보여줄 문장.
const MESSAGES = {
    task: "할 일로 정리했어요",
    schedule: "일정으로 정리했어요",
    memo: "메모로 저장했어요",
    research: "조사 요청은 아직 지원하지 않아 저장하지 않았어요",
}

function ResultCard({ text, result, onClose }) {
    return (
        <section className="result">
            <p className="result__text">입력: {text}</p>
            <p>
                {result.status === "FAILED"
                    ? "정리하지 못했어요. 잠시 후 다시 시도해 주세요."
                    : MESSAGES[result.intent]
                }
            </p>
            <button type="button" className="button button--sub" onClick={onClose}>닫기</button>
        </section>
    )
}

export default ResultCard