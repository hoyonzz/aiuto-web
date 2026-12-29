import Logo from "./Logo"
import Lining from "./Lining"

// 덮인 다이어리. 열릴 때는 겉면이 왼쪽으로 넘어가고, 안쪽 면이 첫 장의 왼쪽이 된다
function ClosedCover({ onOpened }) {
    return (
        <div className="closed-cover" aria-hidden="true">
            <div className="closed-cover__edge" />
            <div className="closed-cover__inside">
                <div className="book__cover">
                    <div className="book__stitch" />
                </div>
                <Lining />
            </div>
            <div
                className="closed-cover__outside"
                onAnimationEnd={(e) => e.target === e.currentTarget && onOpened()}
            >
                <div className="book__cover">
                    <div className="book__stitch" />
                </div>
                <div className="closed-cover__patch">
                    <Logo size={54} />
                    <span>Aiuto</span>
                </div>
                <div className="closed-cover__year">{new Date().getFullYear()}</div>
            </div>
        </div>
    )
}

export default ClosedCover
