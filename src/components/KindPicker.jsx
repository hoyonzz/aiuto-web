import { KINDS } from "../edit"

// 일정 / 할 일 / 메모. radio라서 키보드 화살표로 옮길 수 있다
function KindPicker({ value, onChange }) {
    return (
        <fieldset className="kinds">
            <legend className="visually-hidden">종류</legend>
            {Object.entries(KINDS).map(([kind, { label }]) => (
                <label key={kind} className="kinds__item">
                    <input type="radio" name="kind" value={kind} checked={value === kind} onChange={() => onChange(kind)} />
                    <span>{label}</span>
                </label>
            ))}
        </fieldset>
    )
}

export default KindPicker
