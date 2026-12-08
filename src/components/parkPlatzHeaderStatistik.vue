<script setup>
import { ref, computed, onMounted } from 'vue'
import { getStellplaetze } from '../services/parplatzAPI.js'
import '../styles/parkPlatzHeaderStatistikStyle.css'

// Parkplatzdaten
const stellplaetze = ref([])

// Ladezustand und Fehler
const laden = ref(true)
const fehler = ref('')

// Parkplatzdaten laden
async function ladeStatistik() {
  try {
    laden.value = true
    fehler.value = ''

    stellplaetze.value = await getStellplaetze()
  } catch (error) {
    fehler.value = error.message
    console.error(error)
  } finally {
    laden.value = false
  }
}

// Freie Parkplätze zählen
const anzahlFrei = computed(
  () => stellplaetze.value.filter((p) => p.STATUS?.toLowerCase() === 'frei').length,
)

// Belegte Parkplätze zählen
const anzahlBelegt = computed(
  () => stellplaetze.value.filter((p) => p.STATUS?.toLowerCase() === 'belegt').length,
)

// Gesperrte Parkplätze zählen
const anzahlGesperrt = computed(
  () => stellplaetze.value.filter((p) => p.STATUS?.toLowerCase() === 'gesperrt').length,
)

// Beim Start laden
onMounted(ladeStatistik)
</script>

<template>
  <p v-if="laden">Statistik wird geladen...</p>

  <p v-else-if="fehler">
    {{ fehler }}
  </p>
  <div class="statistik-container">
    <div class="statistik-karte">
      <div class="statistik-icon ffrei">P</div>
      <div class="statistik-info">
        <strong>{{ anzahlFrei }}</strong>
        <span>Frei</span>
      </div>
    </div>

    <div class="statistik-karte">
      <div class="statistik-icon belegt">🚘</div>
      <div class="statistik-info">
        <strong>{{ anzahlBelegt }}</strong>
        <span>Belegt</span>
      </div>
    </div>

    <div class="statistik-karte">
      <div class="statistik-icon gesperrt">🚫</div>
      <div class="statistik-info">
        <strong>{{ anzahlGesperrt }}</strong>
        <span>Gesperrt</span>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
