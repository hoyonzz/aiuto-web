import ScheduleList from "./ScheduleList"
import TaskList from "./TaskList"

function WeekView({ refreshKey, onOpenSettings }) {
    return (
        <>
            <div className="week-top">
                <button type="button" className="icon-button" aria-label="설정" onClick={onOpenSettings}>
                    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                        <polygon points="22.00,11.79 24.84,12.14 24.84,15.86 22.00,16.21 21.22,18.09 22.98,20.35 20.35,22.98 18.09,21.22 16.21,22.00 15.86,24.84 12.14,24.84 11.79,22.00 9.91,21.22 7.65,22.98 5.02,20.35 6.78,18.09 6.00,16.21 3.16,15.86 3.16,12.14 6.00,11.79 6.78,9.91 5.02,7.65 7.65,5.02 9.91,6.78 11.79,6.00 12.14,3.16 15.86,3.16 16.21,6.00 18.09,6.78 20.35,5.02 22.98,7.65 21.22,9.91" />
                        <circle cx="14" cy="14" r="3.6" />
                    </svg>
                </button>
            </div>
            <ScheduleList refreshKey={refreshKey} />
            <TaskList refreshKey={refreshKey} />
        </>
    )
}

export default WeekView
