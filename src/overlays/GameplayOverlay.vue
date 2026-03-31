<script setup lang="ts">
import { ref } from 'vue'

const isLive = ref(true)
</script>

<template>
  <div class="w-screen h-screen relative overflow-hidden bg-transparent">
    <!-- LIVE Indicator - Top Right -->
    <div class="fixed top-8 right-8 z-40 flex items-center gap-2">
      <div class="text-sm font-mono font-bold text-white tracking-widest">
        LIVE
      </div>
      <div v-if="isLive"
           class="w-3 h-3 rounded-full bg-red-600"
           style="animation: pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;">
      </div>
    </div>

    <!-- Top decorative line -->
    <div class="fixed top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#671E51] to-transparent opacity-30 z-30"></div>

    <!-- Left accent line -->
    <div class="fixed left-0 top-0 bottom-0 w-px bg-gradient-to-b from-[#671E51] via-[#B76F9B] to-transparent opacity-20 z-30"></div>

    <!-- Right accent line -->
    <div class="fixed right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#B76F9B] to-[#671E51] opacity-20 z-30"></div>

    <!-- Bottom Bar / Footer -->
    <div class="fixed bottom-0 left-0 right-0 z-40 pointer-events-none">
      <!-- Divider line -->
      <div class="h-px bg-gradient-to-r from-transparent via-[#671E51] to-transparent opacity-40"></div>

      <!-- Content -->
      <div class="bg-black bg-opacity-30 backdrop-blur-md px-8 py-4 border-t border-[#671E51] border-opacity-20">
        <div class="text-xs font-mono text-[#B76F9B] opacity-70 tracking-wide">
          <span class="text-white">osirisfrik</span> // gaming + code
        </div>
      </div>
    </div>

    <!-- Decorative corner squares - Bottom Left -->
    <div class="fixed bottom-0 left-0 z-30">
      <div class="w-12 h-12 border-r-2 border-t-2 border-[#671E51] opacity-40"></div>
    </div>

    <!-- Decorative corner squares - Bottom Right -->
    <div class="fixed bottom-0 right-0 z-30">
      <div class="w-12 h-12 border-l-2 border-t-2 border-[#671E51] opacity-40"></div>
    </div>

    <!-- Decorative corner squares - Top Left -->
    <div class="fixed top-0 left-0 z-30">
      <div class="w-12 h-12 border-r-2 border-b-2 border-[#671E51] opacity-30"></div>
    </div>

    <!-- Decorative corner squares - Top Right -->
    <div class="fixed top-0 right-0 z-30">
      <div class="w-12 h-12 border-l-2 border-b-2 border-[#671E51] opacity-30"></div>
    </div>
  </div>
</template>

<style scoped>
@keyframes slideColor {
  0% {
    background-position: 0% center;
  }
  50% {
    background-position: 100% center;
  }
  100% {
    background-position: 0% center;
  }
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}
</style>
