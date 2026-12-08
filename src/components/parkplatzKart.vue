<script setup>
import { ref, onMounted, computed } from 'vue'
import { getStellplaetze, getFahrzeuge } from '../services/parplatzAPI.js'
import FahrzeugKart from './fahrzeugKart.vue'
import '../styles/parkplatzStyle.css'
import '../styles/fahrzeugStyle.css'
import SuchenKart from './suchenKart.vue'
import { toast } from 'vue3-toastify'


const stellplaetze = ref([])
const fahrzeuge = ref([])
const loading = ref(true)
const error = ref('')

const popupOffen = ref(false)
const ausgewaehltesFahrzeug = ref(null)

// Aktuell ausgewählte Parkebene
const aktiveEbene = ref(1)

const suchFilter = ref({
  suche: '',
  status: 'alle',
})

function filterAktualisieren(neuerFilter) {
  suchFilter.value = neuerFilter

  const suche = neuerFilter.suche.trim().toLowerCase()

  if (!suche) return

  const gefundenerParkplatz = stellplaetze.value.find((platz) => {
    const nummerPasst =
      String(platz.nummer ?? '').toLowerCase() === suche

    const statusPasst =
      neuerFilter.status === 'alle' ||
      String(platz.STATUS ?? '').toLowerCase() === neuerFilter.status

    return nummerPasst && statusPasst
  })

  if (gefundenerParkplatz) {
    const neueEbene = Number(gefundenerParkplatz.ebene_id)

    if (aktiveEbene.value !== neueEbene) {
      aktiveEbene.value = neueEbene

      toast.success(
        `Parkplatz ${gefundenerParkplatz.nummer} auf Ebene ${neueEbene} gefunden!`
      )
    }
  }
}
// Stellplätze nach Ebene filtern
const gefilterteStellplaetze = computed(() => {
  return stellplaetze.value
    .filter((platz) => {
      // Nur die ausgewählte Parkebene
      const richtigeEbene = Number(platz.ebene_id) === aktiveEbene.value

      // Parkplatznummer prüfen
      const richtigeNummer = String(platz.nummer ?? '')
        .toLowerCase()
        .includes(suchFilter.value.suche)

      // Parkplatzstatus prüfen
      const richtigerStatus =
        suchFilter.value.status === 'alle' ||
        String(platz.STATUS ?? '').toLowerCase() === suchFilter.value.status

      return richtigeEbene && richtigeNummer && richtigerStatus
    })
    .sort((a, b) => a.nummer.localeCompare(b.nummer, 'de', { numeric: true }))
})

function popupOeffnen(platz) {
  ausgewaehltesFahrzeug.value = findeFahrzeug(platz.fahrzeug_id)
  if (ausgewaehltesFahrzeug.value) {
    popupOffen.value = true
  }
}

function popupSchliessen() {
  popupOffen.value = false
  ausgewaehltesFahrzeug.value = null
}

// Passendes Fahrzeug zum Stellplatz finden
function findeFahrzeug(fahrzeugId) {
  if (fahrzeugId == null) {
    return null
  }

  return fahrzeuge.value.find((fahrzeug) => Number(fahrzeug.far_id) === Number(fahrzeugId)) || null
}

// Stellplätze aus der API laden
async function ladeStellplaetze() {
  try {
    loading.value = true
    error.value = ''

    const [stellplatzDaten, fahrzeugDaten] = await Promise.all([getStellplaetze(), getFahrzeuge()])

    stellplaetze.value = stellplatzDaten
    fahrzeuge.value = fahrzeugDaten
  } catch (err) {
    error.value = err.message
    console.error(err)
  } finally {
    loading.value = false
  }
}

// Ebene wechseln
function wechsleEbene(ebene) {
  aktiveEbene.value = ebene
}

onMounted(() => {
  ladeStellplaetze()
})
</script>

<template>
  <div class="parkplatz-container">
    <h4>Parkebene {{ aktiveEbene }}</h4>

    <!-- Auswahl der Parkebenen -->
    <div class="ebenen-auswahl">
      <button v-for="ebene in 3" :key="ebene" type="button" class="ebene-button"
        :class="{ aktiv: aktiveEbene === ebene }" :aria-pressed="aktiveEbene === ebene" @click="wechsleEbene(ebene)">
        Ebene {{ ebene }}
      </button>
    </div>
    <SuchenKart @filter-aendern="filterAktualisieren" />
    <h3>Parkplätze Übersicht</h3>

    <p v-if="loading">Stellplätze werden geladen...</p>

    <p v-else-if="error">
      {{ error }}
    </p>

    <div v-else class="parkplatz-grid">
      <div v-for="platz in gefilterteStellplaetze" :key="platz.stplz_id" class="parkplatz" :class="platz.STATUS">
        <h3>{{ platz.nummer }}</h3>

        <p>Ebene: {{ platz.ebene_id }}</p>

        <p>Status: {{ platz.STATUS }}</p>
        <!-- Fahrzeug anzeigen -->
        <div v-if="platz.STATUS === 'belegt'" class="fahrzeug-im-parkplatz">
          <template v-if="findeFahrzeug(platz.fahrzeug_id)">
            <strong>
              {{ findeFahrzeug(platz.fahrzeug_id).kennzeichen }}
            </strong>

            <p>
              {{ findeFahrzeug(platz.fahrzeug_id).marke }}
              {{ findeFahrzeug(platz.fahrzeug_id).modell }}
            </p>
            <!--Fahrzeugdetails -->
            <div>
              <button @click="popupOeffnen(platz)" class="details-button" aria-label="Fahrzeugdetails anzeigen">
                Fahrzeugdetails
              </button>
            </div>
          </template>
          <p v-else>Fahrzeugdaten nicht gefunden</p>
        </div>
      </div>
    </div>
    <Teleport to="body">
      <div v-if="popupOffen" class="popup-overlay" @click.self="popupSchliessen">
        <div class="popup" role="dialog" aria-modal="true" aria-label="Fahrzeugübersicht">
          <button class="popup-schliessen" @click="popupSchliessen" aria-label="Schließen">
            ✕
          </button>
          <FahrzeugKart v-if="ausgewaehltesFahrzeug" :fahrzeug="ausgewaehltesFahrzeug" />
        </div>
      </div>
    </Teleport>
  </div>
</template>
