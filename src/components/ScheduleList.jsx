import ScheduleCard from "./ScheduleCard"

function ScheduleList({ schedules, showWeekday, onEdit }) {
    return (
        <section className="section">
            <h2 className="section__title">일정</h2>
            {schedules.length === 0 && <p className="card card--empty">약속을 적으면 여기 모여요</p>}
            <ul className="list">
                {schedules.map((schedule) => (
                    <ScheduleCard key={schedule.id} schedule={schedule} showWeekday={showWeekday} onEdit={onEdit} />
                ))}
            </ul>
        </section>
    )
}

export default ScheduleList
