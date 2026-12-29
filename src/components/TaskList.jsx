import TaskCard from "./TaskCard"

function TaskList({ title = "할 일", tasks, today, busyIds, error, noDueLabel, onToggle, onEdit }) {
    // 안 끝난 일이 먼저, 끝난 일은 아래에
    const sorted = [...tasks].sort((a, b) => (a.status === "DONE") - (b.status === "DONE"))

    return (
        <section className="section">
            <h2 className="section__title">{title}</h2>
            {error && <p className="error" role="alert">{error}</p>}
            {tasks.length === 0 && <p className="card card--empty">할 일을 적으면 여기 모여요</p>}
            <ul className="list">
                {sorted.map((task) => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        today={today}
                        busy={busyIds.includes(task.id)}
                        noDueLabel={noDueLabel}
                        onToggle={onToggle}
                        onEdit={onEdit}
                    />
                ))}
            </ul>
        </section>
    )
}

export default TaskList
