const TOKEN_KEY = "aiuto_token"

export function saveToken(token) {
    localStorage.setItem(TOKEN_KEY, token)
}

export function getToken() {
    return localStorage.getItem(TOKEN_KEY)
}

export function clearToken() {
    localStorage.removeItem(TOKEN_KEY)
}

export async function login(email, password) {
    // 1. 로그인 요청 보내기
    const res = await fetch("/api/v1/auth/login", {
        method: "POST", body: new URLSearchParams({
            username: email, password: password
        })
    })
    const data = await res.json()
    
    if (!res.ok) {
        throw new Error(data.message)
    }

    saveToken(data.access_token)
}

export async function apiFetch(path, options = {}) {
    const res = await fetch(path, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`}
    })
    const data = await res.json()

    if (!res.ok) {
        throw new Error(data.message)
    }

    return data
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function waitForJob(jobId) {
    for (let i = 0; i < 60; i++) {
        const job = await apiFetch(`/api/v1/ai/jobs/${jobId}`)
        if (job.status === "FAILED" || job.status === "SUCCESS") {
            return job
        }
        await sleep(1000)
    }
    throw new Error("처리가 늦어지고 있습니다. 잠시 후 목록을 확인해 주세요.")
}