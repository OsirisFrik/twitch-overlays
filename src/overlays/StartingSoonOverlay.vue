<script setup lang="ts">
</script>

<template>
  <div class="w-screen h-screen bg-black overflow-hidden flex flex-col items-center justify-center relative">
    <!-- Background grid effect -->
    <div class="absolute inset-0 opacity-5"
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
    <div class="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-[#671E51] opacity-30"></div>
    <div class="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-[#671E51] opacity-30"></div>
    <div class="absolute bottom-8 left-8 w-16 h-16 border-b-2 border-l-2 border-[#671E51] opacity-30"></div>
    <div class="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-[#671E51] opacity-30"></div>

    <!-- Top right label -->
    <div class="absolute top-12 right-12 text-xs font-mono text-[#B76F9B] opacity-50 tracking-widest">
      [BOOT_SEQUENCE]
    </div>

    <!-- Bottom left label -->
    <div class="absolute bottom-12 left-12 text-xs font-mono text-[#B76F9B] opacity-50 tracking-widest">
      [LIVE_SESSION_INIT]
    </div>

    <!-- Main content -->
    <div class="relative z-10 text-center max-w-2xl px-8">
      <!-- Channel name -->
      <div class="mb-8">
        <div class="text-6xl font-bold text-white tracking-wider mb-2"
             style="text-shadow: 0 0 20px rgba(103, 30, 81, 0.3)">
          osirisfrik
        </div>
        <div class="h-px w-32 mx-auto bg-gradient-to-r from-transparent via-[#671E51] to-transparent"></div>
      </div>

      <!-- Main text -->
      <div class="mb-12">
        <div class="text-4xl font-mono text-[#B76F9B] mb-6 tracking-wide">
          stream starting...
        </div>

        <!-- Terminal line -->
        <div class="text-sm font-mono text-[#B76F9B] opacity-70 mb-8">
          <span class="text-green-500">></span> initializing systems...
        </div>
      </div>

      <!-- Progress bar -->
      <div class="mb-12">
        <div class="bg-[#671E51] bg-opacity-20 h-1 w-full rounded-full overflow-hidden border border-[#671E51] border-opacity-30">
          <div class="h-full bg-gradient-to-r from-[#671E51] to-[#B76F9B] rounded-full animate-expand">
          </div>
        </div>
      </div>

      <!-- Status blocks -->
      <div class="flex justify-center gap-4 mb-12">
        <div class="flex items-center gap-2">
          <div class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span class="text-xs font-mono text-[#B76F9B] opacity-60">SYSTEM</span>
        </div>
        <div class="flex items-center gap-2">
          <div class="w-2 h-2 rounded-full bg-green-500 animate-pulse" style="animation-delay: 0.3s"></div>
          <span class="text-xs font-mono text-[#B76F9B] opacity-60">READY</span>
        </div>
      </div>

      <!-- Blinking cursor -->
      <div class="text-sm font-mono text-[#B76F9B]">
        <span class="animate-blink">▮</span>
      </div>
    </div>

    <!-- Bottom info bar -->
    <div class="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#671E51] to-transparent opacity-40"></div>
    <div class="absolute bottom-4 left-8 text-xs font-mono text-[#B76F9B] opacity-40">
      v1.0.0 • ready to stream
    </div>
  </div>
</template>

<style scoped>
@keyframes blink {
  0%, 49% {
    opacity: 1;
  }
  50%, 100% {
    opacity: 0;
  }
}

@keyframes expand {
  0% {
    width: 0%;
  }
  100% {
    width: 100%;
  }
}

.animate-blink {
  animation: blink 1s infinite;
}

.animate-expand {
  animation: expand 2s ease-in-out infinite;
}
</style>
