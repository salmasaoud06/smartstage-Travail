const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

async function request(path, options = {}) {
    let response
    try {
        response = await fetch(`${API_URL}${path}`, {
            headers: { 'Content-Type': 'application/json' },
            ...options,
        })
    } catch {
        throw new Error('Serveur indisponible. Vérifiez que le backend est démarré.')
    }
    if (!response.ok) {
        let message = `Erreur ${response.status}`
        try {
            const body = await response.json()
            message = Array.isArray(body.message) ? body.message.join(', ') : body.message || message
        } catch {
            // réponse sans JSON : on garde le message par défaut
        }
        throw new Error(message)
    }
    return response.json()
}

export const getStages = () => request('/stages')
export const getStageById = (id) => request(`/stages/${id}`)
export const getStagesByVille = (ville) =>
    request(`/stages/ville/${encodeURIComponent(ville)}`)
export const createStage = (data) =>
    request('/stages', { method: 'POST', body: JSON.stringify(data) })
export const updateStage = (id, data) =>
    request(`/stages/${id}`, { method: 'PATCH', body: JSON.stringify(data) })
export const deleteStage = (id) =>
    request(`/stages/${id}`, { method: 'DELETE' })