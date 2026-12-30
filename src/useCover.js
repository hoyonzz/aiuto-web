import { useEffect, useState } from "react"
import { getToken } from "./api"

// 로그인한 적이 있는 탭인지. 로그인이 만료되면 api.js가 새로고침해서 "처음 연 것"과 구별해야 한다
const LOGGED_IN_KEY = "aiuto_logged_in"
const CLOSED_TIME = 700

export function prefersStill() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

// 표지는 펼친 다이어리(wide)와 휴대폰에서 나온다. 그 사이 폭에서는 종이만 가운데 놓여서 덮을 책이 없다
function hasCover(wide) {
    return wide || window.matchMedia("(max-width: 767px)").matches
}

function firstCover(wide) {
    const firstVisit = getToken() === null && sessionStorage.getItem(LOGGED_IN_KEY) === null
    return hasCover(wide) && firstVisit && !prefersStill() ? "closed" : null
}

// 덮인 다이어리의 상태: "closed" → "opening" → null. 처음 열 때 한 번만 나온다
export function useCover(wide, loggedIn) {
    const [cover, setCover] = useState(() => firstCover(wide))
    const [startedWide] = useState(wide)

    // 열리는 도중에 책의 모양이 바뀌면 그만둔다
    if (cover && wide !== startedWide) setCover(null)

    useEffect(() => {
        if (loggedIn) sessionStorage.setItem(LOGGED_IN_KEY, "1")
        else sessionStorage.removeItem(LOGGED_IN_KEY)
    }, [loggedIn])

    // 잠시 보여 준 뒤에 연다. 아무 곳이나 누르거나 키를 누르면 바로 연다
    useEffect(() => {
        if (cover !== "closed") return
        const open = () => setCover("opening")
        const timer = setTimeout(open, CLOSED_TIME)
        window.addEventListener("pointerdown", open)
        window.addEventListener("keydown", open)
        return () => {
            clearTimeout(timer)
            window.removeEventListener("pointerdown", open)
            window.removeEventListener("keydown", open)
        }
    }, [cover])

    return [cover, () => setCover(null)]
}
