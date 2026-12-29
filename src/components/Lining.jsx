import Stamp from "./Stamp"
import Postmark from "./Postmark"

// 첫 장 왼쪽: 북커버 안감과 주머니, 꽂아 둔 우표 엽서. 장식이다
function Lining() {
    const today = new Date()

    return (
        <div className="lining" aria-hidden="true">
            <div className="lining__pocket">
                <div className="lining__card">
                    <Stamp month={today.getMonth() + 1} width={104} />
                    <Postmark date={today} />
                </div>
                <div className="lining__flap">
                    <span className="lining__name">Aiuto</span>
                </div>
            </div>
        </div>
    )
}

export default Lining
