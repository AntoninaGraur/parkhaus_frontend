<script setup>
import { ref, onMounted } from 'vue'


import { getFahrzeuge } from '../services/parplatzAPI.js'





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
  <div>
    <h1>Parkhausverwaltung</h1>
    <h2>Fahrzeugliste</h2>

    <p v-if="fehler">{{ fehler }}</p>

    <table v-else border="1">
      <thead>
        <tr>
          <th>ID</th>
          <th>Kennzeichen</th>
          <th>Marke</th>
          <th>Modell</th>
          <th>Baujahr</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="fahrzeug in fahrzeuge" :key="fahrzeug.far_id">
          <td>{{ fahrzeug.far_id }}</td>
          <td>{{ fahrzeug.kennzeichen }}</td>
          <td>{{ fahrzeug.marke }}</td>
          <td>{{ fahrzeug.modell }}</td>
          <td>{{ fahrzeug.baujahr }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped></style>
