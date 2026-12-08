//getFahrzeuge
const API_URL = 'http://localhost:8080/api'
export async function getFahrzeuge() {
  const response = await fetch(`${API_URL}/fahrzeuge`)

  if (!response.ok) {
    throw new Error('Fehler beim Laden')
  }

  return await response.json()
}

//getStellplatz
export async function getStellplaetze() {
  const response = await fetch(`${API_URL}/stellplaetze`)

  if (!response.ok) {
    throw new Error('Fehler beim Laden der Stellplätze')
  }

  return await response.json()
}

// Parkplatzstatus aktualisieren
export async function updateStellplatzStatus(stplz_id, status) {
  const response = await fetch(`${API_URL}/stellplaetze/${stplz_id}`, {
    method: 'PUT',

    headers: {
      'Content-Type': 'application/json',
    },

    body: JSON.stringify({
      STATUS: status,
    }),
  })

  const daten = await response.json()

  if (!response.ok) {
    throw new Error(daten.message || 'Fehler beim Aktualisieren des Parkplatzstatus')
  }

  return daten
}
