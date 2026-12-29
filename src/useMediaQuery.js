import { useCallback, useSyncExternalStore } from "react"

// CSS 미디어 조건이 지금 맞는지. 창 크기를 바꾸면 따라간다
export function useMediaQuery(query) {
    const subscribe = useCallback(
        (onChange) => {
            const media = window.matchMedia(query)
            media.addEventListener("change", onChange)
            return () => media.removeEventListener("change", onChange)
        },
        [query],
    )
    return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches)
}
