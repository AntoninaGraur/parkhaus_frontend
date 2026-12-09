import { ref, computed, onMounted } from 'vue'
import { getStellplaetze, getFahrzeuge, updateStellplatzStatus } from '../services/parplatzAPI.js'
import { toast } from 'vue3-toastify'

export function useParkplatz() {
  // =====================================
  // 1. REAKTIVE DATEN
  // =====================================

  const stellplaetze = ref([])
  const fahrzeuge = ref([])

  const loading = ref(true)
  const error = ref('')

  const aktiveEbene = ref(1)

  const suchFilter = ref({
    suche: '',
    status: 'alle',
  })

  // =====================================
  // 2. DATEN AUS DER API LADEN
  // =====================================

  async function ladeStellplaetze() {
    try {
      loading.value = true
      error.value = ''

      const [stellplatzDaten, fahrzeugDaten] = await Promise.all([
        getStellplaetze(),
        getFahrzeuge(),
      ])

      stellplaetze.value = stellplatzDaten
      fahrzeuge.value = fahrzeugDaten
    } catch (err) {
      error.value = err.message
      console.error(err)
    } finally {
      loading.value = false
    }
  }

  // =====================================
  // 3. FAHRZEUG ANHAND ID FINDEN
  // =====================================

  function findeFahrzeug(fahrzeugId) {
    if (fahrzeugId == null) {
      return null
    }

    return (
      fahrzeuge.value.find((fahrzeug) => Number(fahrzeug.far_id) === Number(fahrzeugId)) || null
    )
  }

  // =====================================
  // 4. SUCHE UND FILTER
  // =====================================

  function filterAktualisieren(neuerFilter) {
    suchFilter.value = {
      suche: String(neuerFilter.suche ?? '')
        .trim()
        .toLowerCase(),

      status: neuerFilter.status ?? 'alle',
    }

    const suche = suchFilter.value.suche

    if (!suche) return

    const gefundenerParkplatz = stellplaetze.value.find((platz) => {
      const nummerPasst = String(platz.nummer ?? '').toLowerCase() === suche

      const statusPasst =
        suchFilter.value.status === 'alle' ||
        String(platz.STATUS ?? '').toLowerCase() === String(suchFilter.value.status).toLowerCase()

      return nummerPasst && statusPasst
    })

    if (gefundenerParkplatz) {
      const neueEbene = Number(gefundenerParkplatz.ebene_id)

      if (aktiveEbene.value !== neueEbene) {
        aktiveEbene.value = neueEbene

        toast.success(`Parkplatz ${gefundenerParkplatz.nummer} auf Ebene ${neueEbene} gefunden!`)
      }
    }
  }

  // =====================================
  // 5. STELLPLÄTZE FILTERN
  // =====================================

  const gefilterteStellplaetze = computed(() => {
    return stellplaetze.value

      .filter((platz) => {
        const richtigeEbene = Number(platz.ebene_id) === aktiveEbene.value

        const richtigeNummer = String(platz.nummer ?? '')
          .toLowerCase()
          .includes(suchFilter.value.suche)

        const richtigerStatus =
          suchFilter.value.status === 'alle' ||
          String(platz.STATUS ?? '').toLowerCase() === String(suchFilter.value.status).toLowerCase()

        return richtigeEbene && richtigeNummer && richtigerStatus
      })

      .sort((a, b) =>
        String(a.nummer ?? '').localeCompare(String(b.nummer ?? ''), 'de', { numeric: true }),
      )
  })

  // =====================================
  // 6. PARKBENE WECHSELN
  // =====================================

  function wechsleEbene(ebene) {
    aktiveEbene.value = Number(ebene)
  }

  // =====================================
  // 7. PARKPLATZSTATUS AKTUALISIEREN
  // =====================================

  async function statusAktualisieren({ parkplatz, neuerStatus }) {
    try {
      await updateStellplatzStatus(parkplatz.stplz_id, neuerStatus)

      // Aktuelle Stellplätze erneut laden
      stellplaetze.value = await getStellplaetze()

      toast.success(`Parkplatz ${parkplatz.nummer} wurde erfolgreich aktualisiert!`)
    } catch (err) {
      toast.error(err.message)
      console.error(err)
    }
  }

  // =====================================
  // 8. AUTOMATISCH DATEN LADEN
  // =====================================

  onMounted(() => {
    ladeStellplaetze()
  })

  // =====================================
  // 9. FUNKTIONEN UND DATEN ZURÜCKGEBEN
  // =====================================

  return {
    // Daten
    stellplaetze,
    fahrzeuge,
    loading,
    error,

    // Filter
    aktiveEbene,
    suchFilter,
    gefilterteStellplaetze,

    // Funktionen
    ladeStellplaetze,
    findeFahrzeug,
    filterAktualisieren,
    wechsleEbene,
    statusAktualisieren,
  }
}
