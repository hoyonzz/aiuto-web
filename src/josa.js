// 마지막 글자의 받침 번호. 한글로 끝나지 않으면 -1
function finalConsonant(word) {
    const code = word.charCodeAt(word.length - 1) - 0xac00
    if (code < 0 || code > 11171) return -1
    return code % 28
}

// 앞말의 받침을 보고 "을" 또는 "를"을 고른다. 한글로 끝나지 않으면 쉼표로 대신한다
export function objectParticle(word) {
    const final = finalConsonant(word)
    if (final < 0) return ","
    return final === 0 ? "를" : "을"
}

// "9시예요", "30분이에요"
export function copula(word) {
    return finalConsonant(word) > 0 ? "이에요" : "예요"
}
