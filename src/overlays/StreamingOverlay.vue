<script setup lang="ts">
import { ref } from 'vue'

interface Props {
  status?: string
}

withDefaults(defineProps<Props>(), {
  status: 'CODING'
})

const isConnected = ref(true)
</script>

<template>
  <div class="w-[1920px] h-[1080px] bg-black overflow-hidden flex flex-col">
    <!-- Main Content -->
    <div class="flex-1 flex items-start justify-center pt-12 px-8">
      <!-- Webcam Container -->
      <div
        class="relative w-full max-w-2xl aspect-video rounded-2xl border-2 border-[#671E51] overflow-hidden shadow-2xl"
        style="box-shadow: 0 0 40px rgba(167, 110, 155, 0.3), inset 0 0 40px rgba(167, 110, 155, 0.1)"
      >
        <slot name="webcam">
          <div class="w-full h-full bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
            <div class="text-center">
              <div class="text-green-500 font-mono text-lg opacity-50">[ webcam / video ]</div>
            </div>
          </div>
        </slot>
        <!-- Ring Glow Effect -->
        <div
          class="absolute inset-0 rounded-2xl pointer-events-none"
          style="box-shadow: inset 0 0 20px rgba(183, 111, 155, 0.2)"
        ></div>
      </div>
    </div>

    <!-- Spacer -->
    <div class="flex-1"></div>

    <!-- Terminal Section -->
    <div class="px-8 pb-16">
      <!-- Separator Line -->
      <div
        class="w-full h-px mb-8"
        style="background-color: rgba(183, 111, 155, 0.3)"
      ></div>

      <!-- Terminal Text -->
      <div class="mb-8">
        <div class="text-[#B76F9B] font-mono text-base opacity-70 tracking-wide">
          terminal / chat vibes
        </div>
      </div>

      <!-- Status Indicator -->
      <div class="flex items-center gap-3">
        <div class="font-mono text-sm font-bold">
          <span class="text-gray-600">[</span>
          <span class="text-[#A76E9B]">STATUS</span>
          <span class="text-gray-600">:</span>
          <span class="text-purple-400">{{ status }}</span>
          <span class="text-gray-600">]</span>
        </div>
        <div
          v-if="isConnected"
          class="inline-block w-2 h-2 bg-green-500 rounded-full"
          style="animation: pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite"
        ></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

@keyframes blink {
  0%,
  49% {
    opacity: 1;
  }
  50%,
  100% {
    opacity: 0;
  }
}
</style>
