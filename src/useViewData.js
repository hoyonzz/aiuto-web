import { useEffect, useRef, useState } from "react"
import { errorText } from "./errorText"

// 화면의 내용을 불러온다. load는 컴포넌트 밖에 둔 함수, key는 보는 날·주·달이다.
// 돌려주는 data에는 어느 key로 부른 것인지 함께 담는다
export function useViewData(load, key, refreshKey, onLoaded) {
    const [data, setData] = useState(null)
    const [error, setError] = useState("")
    const [reloadKey, setReloadKey] = useState(0)

    // 화면에 반영된 뒤에 알려서, 고치기를 마친 초점을 돌려줄 수 있게 한다
    const onLoadedRef = useRef(onLoaded)
    useEffect(() => {
        onLoadedRef.current = onLoaded
    })
    useEffect(() => {
        if (data) onLoadedRef.current(data.refreshKey)
    }, [data])

    useEffect(() => {
        // 빠르게 넘기면 늦게 온 응답은 버린다
        let stale = false
        const run = async () => {
            try {
                const loaded = await load(key)
                if (stale) return
                setData({ ...loaded, key, refreshKey })
                setError("")
            } catch (err) {
                if (stale) return
                // 다른 날의 내용을 이 날의 것처럼 남겨 두지 않는다
                setData((prev) => (prev?.key === key ? prev : null))
                setError(errorText(err))
                onLoadedRef.current(refreshKey)
            }
        }
        run()
        return () => {
            stale = true
        }
    }, [load, key, refreshKey, reloadKey])

    const reload = () => setReloadKey((count) => count + 1)

    return { data, error, setData, reload }
}
