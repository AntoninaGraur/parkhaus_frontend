const API_URL = 'http://localhost:8080/api'
export async function getFahrzeuge() {
  const response = await fetch(`${API_URL}/fahrzeuge`)

  if (!response.ok) {
    throw new Error('Fehler beim Laden')
  }

  return await response.json()
}
