import { itemKey } from "../edit"
import { dueLabel } from "../week"

function TaskList({ tasks, today, busyIds, error, onToggle, onEdit }) {
    // 안 끝난 일이 먼저, 끝난 일은 아래에
    const sorted = [...tasks].sort((a, b) => (a.status === "DONE") - (b.status === "DONE"))

    return (
        <section className="section">
            <h2 className="section__title">할 일</h2>
            {error && <p className="error" role="alert">{error}</p>}
            {tasks.length === 0 && <p className="card card--empty">할 일을 적으면 여기 모여요</p>}
            <ul className="list">
                {sorted.map((task) => (
                    <li key={task.id} className={task.status === "DONE" ? "card card--task card--done" : "card card--task"}>
                        <label className="task-check">
                            <input
                                type="checkbox"
                                aria-label={`${task.title} 끝냄`}
                                checked={task.status === "DONE"}
                                aria-disabled={busyIds.includes(task.id)}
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
                            <span className="card__meta">{dueLabel(task.due_date, today)}</span>
                        </button>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default TaskList
