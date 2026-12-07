<script setup>
import { ref, onMounted } from 'vue'
import { getFahrzeuge } from '../services/parplatzAPI.js'
import '../styles/fahrzeugStyle.css'

const fahrzeuge = ref([])
const fehler = ref('')


async function ladeFahrzeuge() {
  try {
    fahrzeuge.value = await getFahrzeuge()
  } catch (error) {
    fehler.value = error.message
  }
}

onMounted(() => {
  ladeFahrzeuge()
})

</script>

<template>
  <div class="fahrzeug-container">

    <h2>Parkplätze Übersicht</h2>

    <p v-if="fehler">{{ fehler }}</p>

    <div v-else class="fahrzeug-liste">

      <div v-for="fahrzeug in fahrzeuge" :key="fahrzeug.far_id" class="fahrzeug-karte">

        <div class="kennzeichen">
          {{ fahrzeug.kennzeichen }}
        </div>

        <div class="fahrzeug-info">
          {{ fahrzeug.marke }} {{ fahrzeug.modell }}
        </div>

        <div class="baujahr">
          Baujahr: {{ fahrzeug.baujahr }}
        </div>

      </div>

    </div>

  </div>
</template>

<style scoped></style>
