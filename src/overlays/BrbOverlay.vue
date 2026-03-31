<script setup lang="ts">
</script>

<template>
  <div class="w-screen h-screen bg-black overflow-hidden flex flex-col items-center justify-center relative">
    <!-- Background grid effect -->
    <div class="absolute inset-0 opacity-3"
         style="background-image: linear-gradient(rgba(103, 30, 81, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(103, 30, 81, 0.5) 1px, transparent 1px);
                background-size: 100px 100px;">
    </div>

    <!-- Accent lines -->
    <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#671E51] to-transparent opacity-40"></div>
    <div class="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-[#671E51] via-[#B76F9B] to-transparent opacity-30"></div>
    <div class="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#B76F9B] to-[#671E51] opacity-30"></div>

    <!-- Corner decorations -->
    <div class="absolute top-12 left-12 w-16 h-16 border-t-2 border-l-2 border-[#671E51] opacity-25"></div>
    <div class="absolute top-12 right-12 w-16 h-16 border-t-2 border-r-2 border-[#671E51] opacity-25"></div>
    <div class="absolute bottom-12 left-12 w-16 h-16 border-b-2 border-l-2 border-[#671E51] opacity-25"></div>
    <div class="absolute bottom-12 right-12 w-16 h-16 border-b-2 border-r-2 border-[#671E51] opacity-25"></div>

    <!-- Top left label -->
    <div class="absolute top-16 left-16 text-xs font-mono text-[#B76F9B] opacity-40 tracking-widest">
      [IDLE_MODE]
    </div>

    <!-- Top right label -->
    <div class="absolute top-16 right-16 text-xs font-mono text-[#B76F9B] opacity-40 tracking-widest">
      [AWAY]
    </div>

    <!-- Main content -->
    <div class="relative z-10 text-center max-w-2xl px-8">
      <!-- Main container frame -->
      <div class="relative mb-16">
        <!-- Frame border -->
        <div class="absolute -inset-10 border-2 border-[#671E51] opacity-20 pointer-events-none"></div>

        <!-- Glow effect -->
        <div class="absolute -inset-10 rounded-lg pointer-events-none"
             style="box-shadow: 0 0 50px rgba(103, 30, 81, 0.2), inset 0 0 50px rgba(103, 30, 81, 0.08);">
        </div>

        <!-- Content -->
        <div class="relative z-20 py-12 px-8">
          <!-- Main text -->
          <div class="text-6xl font-mono font-bold text-[#B76F9B] tracking-widest mb-8 animate-pulse-slow"
               style="text-shadow: 0 0 40px rgba(183, 111, 155, 0.3)">
            [ PAUSED ]
          </div>

          <!-- Divider -->
          <div class="h-px w-40 mx-auto bg-gradient-to-r from-transparent via-[#671E51] to-transparent mb-8"></div>

          <!-- Secondary text with animated dots -->
          <div class="text-xl font-mono text-white opacity-75 tracking-wide h-8 flex items-center justify-center">
            <span class="text-[#B76F9B]">&gt;</span>
            <span class="ml-2">grabbing coffee</span>
            <span class="animate-dots ml-1">.</span>
            <span class="animate-dots" style="animation-delay: 0.3s">.</span>
            <span class="animate-dots" style="animation-delay: 0.6s">.</span>
          </div>
        </div>
      </div>

      <!-- Status indicators -->
      <div class="flex justify-center gap-6 mb-8">
        <div class="flex items-center gap-2">
          <div class="w-2 h-2 rounded-full bg-yellow-600 animate-pulse"></div>
          <span class="text-xs font-mono text-[#B76F9B] opacity-60">WAITING</span>
        </div>
        <div class="flex items-center gap-2">
          <div class="w-2 h-2 rounded-full bg-yellow-600 animate-pulse" style="animation-delay: 0.5s"></div>
          <span class="text-xs font-mono text-[#B76F9B] opacity-60">PAUSED</span>
        </div>
      </div>

      <!-- Terminal cursor -->
      <div class="text-sm font-mono text-[#B76F9B] tracking-widest">
        <span class="animate-blink">▮</span>
      </div>

      <!-- Bottom info -->
      <div class="mt-12 text-xs font-mono text-[#B76F9B] opacity-35 tracking-widest">
        [SYSTEM_STATUS: IDLE]
      </div>
    </div>

    <!-- Bottom accent line -->
    <div class="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#671E51] to-transparent opacity-40"></div>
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

@keyframes dots {
  0%, 20% {
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
}

@keyframes pulse_slow {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.85;
  }
}

.animate-blink {
  animation: blink 1s infinite;
}

.animate-dots {
  animation: dots 1.8s infinite;
}

.animate-pulse-slow {
  animation: pulse_slow 2.5s ease-in-out infinite;
}
</style>
