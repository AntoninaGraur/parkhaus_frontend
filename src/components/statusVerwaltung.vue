<script setup>
import { computed, ref } from 'vue'
//import { toast } from 'vue3-toastify'
import '../styles/statusVerwaltungStyle.css'

const props = defineProps({
  parkplatz: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['status-aendern', 'schliessen'])

const bestaetigungAnzeigen = ref(false)

const status = computed(() => String(props.parkplatz.STATUS ?? '').toLowerCase())

const neuerStatus = computed(() => {
  if (status.value === 'frei') return 'gesperrt'
  if (status.value === 'gesperrt') return 'frei'
  return null
})

function bestaetigen() {
  if (!neuerStatus.value) return
  emit('status-aendern', {
    parkplatz: props.parkplatz,
    neuerStatus: neuerStatus.value,
  })
  emit('schliessen')

  bestaetigungAnzeigen.value = false
}

function abbrechen() {
  bestaetigungAnzeigen.value = false
  emit('schliessen')
}
</script>

<template>
  <div class="status-verwaltung">
    <p>
      Möchtest du Parkplatz
      <strong>{{ parkplatz.nummer }}</strong>
      wirklich
      {{ neuerStatus === 'gesperrt' ? 'sperren' : 'freigeben' }}?
    </p>

    <div class="status-popup-buttons">
      <button type="button" class="btn-bestaetigen" @click="bestaetigen">Bestätigen</button>

      <button type="button" class="btn-abbrechen" @click="abbrechen">Abbrechen</button>
    </div>
  </div>
</template>
