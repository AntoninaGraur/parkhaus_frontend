<script setup>
//import StatusVerwaltung from './statusVerwaltung.vue'
import '../styles/parkplatzStyle.css'
import '../styles/fahrzeugStyle.css'
// =====================================
// 1. PROPS VOM PARENT EMPFANGEN
// =====================================

defineProps({
  platz: {
    type: Object,
    required: true,
  },

  fahrzeug: {
    type: Object,
    default: null,
  },
})

// =====================================
// 2. EVENTS DEFINIEREN
// =====================================

const emit = defineEmits(['details-oeffnen', 'status-popup-oeffnen', 'status-aendern'])
</script>

<template>
  <div class="parkplatz" :class="platz.STATUS">
    <!-- Parkplatzinformationen -->
    <h3 class="parkplatz-nummer">{{ platz.nummer }}</h3>
    <span class="status-badge" :class="platz.STATUS">
      {{ platz.STATUS }}
    </span>
    <div>
      <button v-if="platz.STATUS === 'frei' || platz.STATUS === 'gesperrt'" class="status-button"
        @click="emit('status-popup-oeffnen', platz)">
        {{ platz.STATUS === 'frei' ? 'Parkplatz sperren' : 'Sperrung aufheben' }}
      </button>
    </div>

    <!-- Fahrzeug anzeigen -->
    <div v-if="platz.STATUS === 'belegt'" class="fahrzeug-im-parkplatz">
      <template v-if="fahrzeug">
        <strong>
          {{ fahrzeug.kennzeichen }}
        </strong>
        <div class="fahrzeug-zeile">
          <p>
            {{ fahrzeug.marke }}
            {{ fahrzeug.modell }}
          </p>

          <!-- Fahrzeugdetails öffnen -->
          <button class="details-button" @click="emit('details-oeffnen', platz)" aria-label="Fahrzeugdetails anzeigen">
            Fahrzeugdetails
          </button>
        </div>
      </template>
      <p v-else>Fahrzeugdaten nicht gefunden</p>
    </div>
  </div>
</template>
