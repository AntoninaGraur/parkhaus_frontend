<script setup>
import { ref, onMounted, computed } from 'vue'
import { getStellplaetze, getFahrzeuge } from '../services/parplatzAPI.js'
import '../styles/parkplatzStyle.css'

const stellplaetze = ref([])
const fahrzeuge = ref([])
const loading = ref(true)
const error = ref('')

// Aktuell ausgewählte Parkebene
const aktiveEbene = ref(1)

// Stellplätze nach Ebene filtern
const gefilterteStellplaetze = computed(() => {
  return stellplaetze.value
    .filter((platz) => Number(platz.ebene_id) === aktiveEbene.value)
    .sort((a, b) => a.nummer.localeCompare(b.nummer, 'de', { numeric: true }))
})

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
    <h2>Parkebene {{ aktiveEbene }}</h2>

    <!-- Auswahl der Parkebenen -->
    <div class="ebenen-auswahl">
      <button v-for="ebene in 3" :key="ebene" type="button" class="ebene-button"
        :class="{ aktiv: aktiveEbene === ebene }" :aria-pressed="aktiveEbene === ebene" @click="wechsleEbene(ebene)">
        Ebene {{ ebene }}
      </button>
    </div>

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
            <!-- Ausklappbare Fahrzeugdetails -->
            <details class="fahrzeug-details">
              <summary>Fahrzeugdetails</summary>

              <div class="details-inhalt">
                <p>
                  <strong>Fahrzeug-ID:</strong>
                  {{ findeFahrzeug(platz.fahrzeug_id).far_id }}
                </p>

                <p>
                  <strong>Kennzeichen:</strong>
                  {{ findeFahrzeug(platz.fahrzeug_id).kennzeichen }}
                </p>

                <p>
                  <strong>Marke:</strong>
                  {{ findeFahrzeug(platz.fahrzeug_id).marke }}
                </p>

                <p>
                  <strong>Modell:</strong>
                  {{ findeFahrzeug(platz.fahrzeug_id).modell }}
                </p>

                <p>
                  <strong>Baujahr:</strong>
                  {{ findeFahrzeug(platz.fahrzeug_id).baujahr }}
                </p>

                <p>
                  <strong>Gast-ID:</strong>
                  {{ findeFahrzeug(platz.fahrzeug_id).gast_id }}
                </p>
              </div>
            </details>
          </template>
          <p v-else>Fahrzeugdaten nicht gefunden</p>
        </div>
      </div>
    </div>
  </div>
</template>
