import Stamp from "./Stamp"
import Postmark from "./Postmark"
import { weekName } from "../week"

// 주 이동 화살표 그림
function arrowIcon(path) {
    return (
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d={path} />
        </svg>
    )
}

// 주 이동, 설정, 우표, 제목과 개수 줄
function WeekHeader({ weekStart, today, isThisWeek, title, summary, onPrev, onNext, onToday, onOpenSettings }) {
    return (
        <header className={isThisWeek ? "week-head week-head--now" : "week-head"}>
            <div className="week-nav">
                <button type="button" className="week-nav__arrow" aria-label="이전 주" onClick={onPrev}>
                    {arrowIcon("M18 5l-9 9 9 9")}
                </button>
                <span className="week-nav__name" aria-live="polite">{weekName(weekStart, today)}</span>
                <button type="button" className="week-nav__arrow" aria-label="다음 주" onClick={onNext}>
                    {arrowIcon("M10 5l9 9-9 9")}
                </button>
                {!isThisWeek && (
                    <button type="button" className="week-nav__today" onClick={onToday}>
                        <span>오늘</span>
                    </button>
                )}
            </div>
            <div className="week-head__text">
                <h1 className="week-head__title">{title}</h1>
                <p className="week-head__summary">{summary}</p>
            </div>
            <div className="week-stamp">
                <Stamp month={weekStart.getMonth() + 1} width={56} />
                {isThisWeek && <Postmark date={today} width={82} />}
            </div>
            <button type="button" className="icon-button week-head__settings" aria-label="설정" onClick={onOpenSettings}>
                <svg aria-hidden="true" width="24" height="24" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                    <polygon points="22.00,11.79 24.84,12.14 24.84,15.86 22.00,16.21 21.22,18.09 22.98,20.35 20.35,22.98 18.09,21.22 16.21,22.00 15.86,24.84 12.14,24.84 11.79,22.00 9.91,21.22 7.65,22.98 5.02,20.35 6.78,18.09 6.00,16.21 3.16,15.86 3.16,12.14 6.00,11.79 6.78,9.91 5.02,7.65 7.65,5.02 9.91,6.78 11.79,6.00 12.14,3.16 15.86,3.16 16.21,6.00 18.09,6.78 20.35,5.02 22.98,7.65 21.22,9.91" />
                    <circle cx="14" cy="14" r="3.6" />
                </svg>
            </button>
        </header>
    )
}

export default WeekHeader
