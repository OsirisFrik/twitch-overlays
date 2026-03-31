<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getChannelFromQuery, getStreamDuration } from '../libs/twitch'

const streamDuration = ref('[--:--:--]')

onMounted(async () => {
  const channelName = getChannelFromQuery()
  if (channelName) {
    const duration = await getStreamDuration(channelName)
    if (duration) {
      streamDuration.value = duration
    }
  }
})
</script>

<template>
  <div class="w-screen h-screen bg-black overflow-hidden flex flex-col items-center justify-center relative">
    <!-- Background grid effect -->
    <div class="absolute inset-0 opacity-3"
         style="background-image: linear-gradient(rgba(103, 30, 81, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(103, 30, 81, 0.5) 1px, transparent 1px);
                background-size: 100px 100px;">
    </div>

    <!-- Top accent line -->
    <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#671E51] to-transparent opacity-40"></div>

    <!-- Left accent line -->
    <div class="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-[#671E51] via-[#B76F9B] to-transparent opacity-30"></div>

    <!-- Right accent line -->
    <div class="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#B76F9B] to-[#671E51] opacity-30"></div>

    <!-- Corner decorations -->
    <div class="absolute top-12 left-12 w-16 h-16 border-t-2 border-l-2 border-[#671E51] opacity-25"></div>
    <div class="absolute top-12 right-12 w-16 h-16 border-t-2 border-r-2 border-[#671E51] opacity-25"></div>
    <div class="absolute bottom-12 left-12 w-16 h-16 border-b-2 border-l-2 border-[#671E51] opacity-25"></div>
    <div class="absolute bottom-12 right-12 w-16 h-16 border-b-2 border-r-2 border-[#671E51] opacity-25"></div>

    <!-- Top left label -->
    <div class="absolute top-16 left-16 text-xs font-mono text-[#B76F9B] opacity-40 tracking-widest">
      [STREAM_ENDED]
    </div>

    <!-- Bottom right label -->
    <div class="absolute bottom-16 right-16 text-xs font-mono text-[#B76F9B] opacity-40 tracking-widest">
      [DISCONNECTING...]
    </div>

    <!-- Main content container -->
    <div class="relative z-10 text-center max-w-3xl px-8">
      <!-- Main container frame -->
      <div class="relative mb-12">
        <!-- Frame border -->
        <div class="absolute -inset-8 border-2 border-[#671E51] opacity-20 pointer-events-none"></div>

        <!-- Glow effect -->
        <div class="absolute -inset-8 rounded-lg pointer-events-none"
             style="box-shadow: 0 0 40px rgba(103, 30, 81, 0.15), inset 0 0 40px rgba(103, 30, 81, 0.05);">
        </div>

        <!-- Main title -->
        <div class="relative z-20 py-8">
          <div class="text-5xl font-mono font-bold text-[#B76F9B] tracking-wider mb-4 animate-flicker"
               style="text-shadow: 0 0 30px rgba(183, 111, 155, 0.4)">
            [ SESSION TERMINATED ]
          </div>

          <!-- Divider line -->
          <div class="h-px w-48 mx-auto bg-gradient-to-r from-transparent via-[#671E51] to-transparent mb-6"></div>

          <!-- Secondary text -->
          <div class="text-2xl font-mono text-white opacity-80 tracking-wide">
            thanks for watching.
          </div>
        </div>
      </div>

      <!-- Status line -->
      <div class="text-xs font-mono text-[#B76F9B] opacity-50 mt-8 tracking-widest">
        <span class="text-green-600 animate-pulse">●</span> SESSION_STATUS: OFFLINE
      </div>

      <!-- Footer info -->
      <div class="mt-12 text-xs font-mono text-[#B76F9B] opacity-40 space-y-2">
        <div>until next time...</div>
        <div>stream_duration: {{ streamDuration }}</div>
      </div>
    </div>

    <!-- Bottom accent line -->
    <div class="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#671E51] to-transparent opacity-40"></div>
  </div>
</template>

<style scoped>
@keyframes flicker {
  0%, 100% {
    opacity: 1;
  }
  2% {
    opacity: 0.95;
  }
  4% {
    opacity: 1;
  }
  8% {
    opacity: 0.97;
  }
  10% {
    opacity: 1;
  }
}

.animate-flicker {
  animation: flicker 3s ease-in-out infinite;
}
</style>
