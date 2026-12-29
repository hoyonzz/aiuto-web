// 펼친 다이어리의 장식: 골덴 북커버, 종이 단면, 가운데 골, 가름끈
function BookFrame() {
    return (
        <>
            <div className="book__cover" aria-hidden="true">
                <div className="book__stitch" />
            </div>
            <div className="book__edge book__edge--left" aria-hidden="true" />
            <div className="book__edge book__edge--right" aria-hidden="true" />
            <div className="book__gutter" aria-hidden="true" />
            <div className="book__ribbon" aria-hidden="true" />
        </>
    )
}

export default BookFrame
