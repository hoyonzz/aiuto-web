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

async function request(path, options) {
    const res = await fetch(path, options)

    let data
    try {
        data = await res.json()
    } catch {
        data = null
    }

    if (res.ok) {
        return data
    }
    if (res.status === 401 && getToken()) {
        clearToken()
        window.location.reload()
    }
    if (data) {
        throw new Error(data.message)
    }
    if (res.status === 429) {
        throw new Error("요청이 너무 많습니다. 약 1분 뒤에 다시 시도해 주세요.")
    }
    throw new Error("서버가 불안정합니다. 잠시 후 다시 이용해 주세요.")
}

export async function login(email, password) {
    const data = await request("/api/v1/auth/login", {
        method: "POST",
        body: new URLSearchParams({ username: email, password: password }),
    })
    saveToken(data.access_token)
}

export async function apiFetch(path, options = {}) {
    return request(path, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`,
        },
    })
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