// 요청 오류를 화면에 보여 줄 문장으로 바꾼다.
// 연결 자체가 안 되면 fetch가 영어 문구의 TypeError를 던지므로 그대로 보여 주지 않는다
export function errorText(err) {
    if (err instanceof TypeError) return "서버가 불안정합니다. 잠시 후 다시 이용해 주세요."
    return err.message
}
