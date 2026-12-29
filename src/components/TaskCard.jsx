import { itemKey } from "../edit"
import { dueBadge, dueLabel } from "../week"

// noDueLabel은 마감이 없는 일에 대신 쓰는 말
function TaskCard({ task, today, busy, noDueLabel, onToggle, onEdit }) {
    const done = task.status === "DONE"
    // 이미 끝낸 일에는 남은 날수를 세지 않는다
    const due = done ? dueLabel(task.due_date, today) : dueBadge(task.due_date, today)

    return (
        <li className={done ? "card card--task card--done" : "card card--task"}>
            <label className="task-check">
                <input
                    type="checkbox"
                    aria-label={`${task.title} 끝냄`}
                    checked={done}
                    aria-disabled={busy}
                    onChange={() => onToggle(task)}
                />
            </label>
            <button
                type="button"
                className="task-open"
                aria-haspopup="dialog"
                data-card={itemKey("task", task.id)}
                onClick={(e) => onEdit("task", task, e.currentTarget)}
            >
                <span className="card__title">{task.title}</span>
                <span className="card__meta">{due || noDueLabel}</span>
            </button>
        </li>
    )
}

export default TaskCard
