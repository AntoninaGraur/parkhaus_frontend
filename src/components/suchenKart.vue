<script setup>
import { ref, watch } from 'vue'
import '../styles/sucheStyle.css'
const emit = defineEmits(['filter-aendern'])

const suchbegriff = ref('')
const statusFilter = ref('alle')

function filterAktualisieren() {
  emit('filter-aendern', {
    suche: suchbegriff.value.trim().toLowerCase(),
    status: statusFilter.value
  })
}

function filterZuruecksetzen() {
  suchbegriff.value = ''
  statusFilter.value = 'alle'
}

watch([suchbegriff, statusFilter], filterAktualisieren)
</script>

<template>
  <div class="suche-container">

    <h3>Parkplatz suchen</h3>

    <div class="suche-felder">

      <div class="suche-eingabe">
        <label for="parkplatzsuche">Parkplatznummer</label>

        <input id="parkplatzsuche" v-model="suchbegriff" type="search" placeholder="z. B. P07" />
      </div>

      <div class="status-filter">
        <label for="statusfilter">Status</label>

        <select id="statusfilter" v-model="statusFilter">
          <option value="alle">Alle</option>
          <option value="frei">Frei</option>
          <option value="belegt">Belegt</option>
          <option value="gesperrt">Gesperrt</option>
        </select>
      </div>

      <button type="button" class="reset-button" @click="filterZuruecksetzen">
        Zurücksetzen
      </button>

    </div>

  </div>
</template>
