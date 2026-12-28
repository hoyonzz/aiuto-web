// 앞말의 받침을 보고 "을" 또는 "를"을 고른다. 한글로 끝나지 않으면 쉼표로 대신한다
export function objectParticle(word) {
    const code = word.charCodeAt(word.length - 1) - 0xac00
    if (code < 0 || code > 11171) return ","
    return code % 28 === 0 ? "를" : "을"
}
