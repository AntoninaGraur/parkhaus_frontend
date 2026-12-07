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
  <div class="fahrzeug-container">

    <h2>Fahrzeugübersicht</h2>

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

<style scoped>
.fahrzeug-container {
  padding: 20px;
}

.fahrzeug-liste {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
}

.fahrzeug-karte {
  width: 180px;
  min-height: 110px;

  background-color: #e2e0e0;
  border: 2px solid #0f1169;

  border-radius: 5px;

  padding: 15px;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  text-align: center;
  color: #111;
}

.kennzeichen {
  background-color: white;
  border: 2px solid #0f1169;
  border-radius: 4px;

  padding: 5px 10px;

  font-size: 16px;
  font-weight: bold;

  margin-bottom: 10px;
}

.fahrzeug-info {
  font-size: 16px;
  font-weight: bold;
  color: #4e0404;
}

.baujahr {
  font-size: 14px;
  margin-top: 7px;
  color: #0d0940;
}
</style>
