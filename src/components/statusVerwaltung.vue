<script setup>
import { computed, ref } from 'vue'
import { toast } from 'vue3-toastify'
import '../styles/statusVerwaltungStyle.css'

const props = defineProps({
  parkplatz: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['status-aendern'])

const bestaetigungAnzeigen = ref(false)

const status = computed(() =>
  String(props.parkplatz.STATUS ?? '').toLowerCase()
)

const neuerStatus = computed(() => {
  if (status.value === 'frei') return 'gesperrt'
  if (status.value === 'gesperrt') return 'frei'
  return null
})

function statusAendern() {
  if (!neuerStatus.value) {
    toast.warning('Dieser Parkplatz kann nicht gesperrt werden.')
    return
  }

  bestaetigungAnzeigen.value = true
}

function bestaetigen() {
  emit('status-aendern', {
    parkplatz: props.parkplatz,
    neuerStatus: neuerStatus.value
  })

  bestaetigungAnzeigen.value = false
}

function abbrechen() {
  bestaetigungAnzeigen.value = false
}


</script>

<template>
  <div class="status-verwaltung">

    <button v-if="neuerStatus" type="button" @click="statusAendern">
      {{ status === 'frei'
        ? 'Parkplatz sperren'
        : 'Sperrung aufheben'
      }}
    </button>

    <p v-if="bestaetigungAnzeigen">
      Möchtest du Parkplatz
      <strong>{{ parkplatz.nummer }}</strong>
      wirklich
      {{ neuerStatus === 'gesperrt'
        ? 'sperren'
        : 'freigeben'
      }}?
    </p>

    <div v-if="bestaetigungAnzeigen">
      <button type="button" @click="bestaetigen">
        Bestätigen
      </button>

      <button type="button" @click="abbrechen">
        Abbrechen
      </button>
    </div>

  </div>
</template>
