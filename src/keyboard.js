// 화면 자판이 가린 높이를 CSS 변수 --keyboard에 적는다.
// 안드로이드는 index.html의 interactive-widget 설정으로 화면이 자판 위까지만 줄어서 0이고,
// 그 설정이 없는 아이폰에서만 값이 생긴다
export function watchKeyboard() {
    const viewport = window.visualViewport
    if (!viewport) return
    const update = () => {
        // 손가락으로 확대한 것은 자판이 아니다
        const covered = viewport.scale > 1.01 ? 0 : window.innerHeight - viewport.height - viewport.offsetTop
        document.documentElement.style.setProperty("--keyboard", `${Math.max(0, Math.round(covered))}px`)
    }
    viewport.addEventListener("resize", update)
    viewport.addEventListener("scroll", update)
}
