<script setup>
import '../styles/fahrzeugStyle.css'

defineProps({
  fahrzeug: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <div class="fahrzeug-container">

    <h2>Fahrzeugdetails</h2>

    <div class="fahrzeug-karte">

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
</template>
