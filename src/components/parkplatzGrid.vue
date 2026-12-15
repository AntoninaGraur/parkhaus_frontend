<script setup>
import { ref } from 'vue'

// Composable importieren
import { useParkplatz } from '../composables/useParkplatz.js'

// Komponenten importieren
import StatusVerwaltung from './statusVerwaltung.vue'
import FahrzeugKart from './fahrzeugKart.vue'
import SuchenKart from './suchenKart.vue'
import ParkplatzKarte from './parkplatzKart.vue'
// CSS importieren
import '../styles/parkplatzStyle.css'
import '../styles/fahrzeugStyle.css'
import '../styles/statusVerwaltungStyle.css'

// =====================================
// 1. PARKPLATZLOGIK AUS COMPOSABLE
// =====================================

const {
  loading,
  error,
  aktiveEbene,
  gefilterteStellplaetze,
  findeFahrzeug,
  filterAktualisieren,
  wechsleEbene,
  statusAktualisieren,
} = useParkplatz()

// =====================================
// 2. FAHRZEUG POPUP
// =====================================

const popupOffen = ref(false)
const ausgewaehltesFahrzeug = ref(null)

const statusPopupOffen = ref(false)
const ausgewaehlterParkplatz = ref(null)

// Popup öffnen
function popupOeffnen(platz) {
  ausgewaehltesFahrzeug.value = findeFahrzeug(platz.fahrzeug_id)

  if (ausgewaehltesFahrzeug.value) {
    popupOffen.value = true
  }
}

// Popup schließen
function popupSchliessen() {
  popupOffen.value = false

  ausgewaehltesFahrzeug.value = null
}

function statusPopupOeffnen(platz) {
  ausgewaehlterParkplatz.value = platz
  statusPopupOffen.value = true
}

function statusPopupSchliessen() {
  statusPopupOffen.value = false
  ausgewaehlterParkplatz.value = null
}
</script>

<template>
  <div class="parkplatz-container">
    <!-- Parkebenen auswählen -->
    <div class="ebenen-auswahl">
      <button v-for="ebene in 3" :key="ebene" type="button" class="ebene-button"
        :class="{ aktiv: aktiveEbene === ebene }" :aria-pressed="aktiveEbene === ebene" @click="wechsleEbene(ebene)">
        Ebene {{ ebene }}
      </button>
    </div>

    <!-- Suche -->
    <SuchenKart @filter-aendern="filterAktualisieren" />

    <h3 class="parkplatz-header">Parkplätze Übersicht</h3>

    <!-- Laden -->
    <p v-if="loading">Stellplätze werden geladen...</p>

    <!-- Fehler -->
    <p v-else-if="error">
      {{ error }}
    </p>

    <!-- Parkplatz Grid -->
    <div v-else class="parkplatz-grid">
      <ParkplatzKarte v-for="platz in gefilterteStellplaetze" :key="platz.stplz_id" :platz="platz"
        :fahrzeug="findeFahrzeug(platz.fahrzeug_id)" @details-oeffnen="popupOeffnen"
        @status-aendern="statusAktualisieren" @status-popup-oeffnen="statusPopupOeffnen" />

      <p v-if="gefilterteStellplaetze.length === 0">Keine passenden Parkplätze gefunden.</p>
    </div>

    <!-- Fahrzeug Popup -->
    <Teleport to="body">
      <div v-if="popupOffen" class="popup-overlay" @click.self="popupSchliessen">
        <div class="popup" role="dialog" aria-modal="true" aria-label="Fahrzeugübersicht">
          <button class="popup-schliessen" @click="popupSchliessen" aria-label="Schließen">
            ✕
          </button>

          <FahrzeugKart v-if="ausgewaehltesFahrzeug" :fahrzeug="ausgewaehltesFahrzeug" />
        </div>
      </div>
    </Teleport>4
    <!-- Statusverwaltung Popup -->
    <Teleport to="body">
      <div v-if="statusPopupOffen" class="popup-overlay" @click.self="statusPopupSchliessen">
        <div class="popup" role="dialog" aria-modal="true" aria-label="Statusverwaltung">
          <button class="popup-schliessen" @click="statusPopupSchliessen">✕</button>

          <StatusVerwaltung v-if="ausgewaehlterParkplatz" :parkplatz="ausgewaehlterParkplatz"
            @status-aendern="statusAktualisieren" @schliessen="statusPopupSchliessen" />
        </div>
      </div>
    </Teleport>
  </div>
</template>
