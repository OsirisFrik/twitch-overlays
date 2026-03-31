<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getChannelInfo, getChannelFromQuery } from '../libs/twitch'

const status = ref('CODING')
const timestamp = ref(new Date().toLocaleTimeString())
const streamTitle = ref('My Awesome Stream Title')
const gameName = ref('Game Title')
const isLoading = ref(false)

onMounted(async () => {
  const channelName = getChannelFromQuery()
  if (channelName) {
    isLoading.value = true
    const channelInfo = await getChannelInfo(channelName)
    if (channelInfo) {
      streamTitle.value = channelInfo.title
      gameName.value = channelInfo.game_name
    }
    isLoading.value = false
  }

  // Update timestamp every second
  setInterval(() => {
    timestamp.value = new Date().toLocaleTimeString()
  }, 1000)
})
</script>

<template>
  <div class="w-screen h-screen bg-black overflow-hidden flex flex-col font-mono">
    <!-- Top Bar / Header -->
    <div class="border-b border-[#671E51] border-opacity-20 px-8 py-4 flex justify-between items-center gap-4">
      <div class="text-xs text-[#B76F9B] text-opacity-60 tracking-widest">
        LIVE_SCENE
      </div>

      <div class="flex-1 text-center">
        <div class="text-sm text-white font-semibold mb-1" :class="{ 'opacity-50': isLoading }">
          {{ streamTitle }}
        </div>
        <div class="text-xs text-[#B76F9B] text-opacity-70" :class="{ 'opacity-50': isLoading }">
          Playing: {{ gameName }}
        </div>
      </div>

      <div class="text-xs text-[#B76F9B] text-opacity-40">
        {{ timestamp }}
      </div>
    </div>

    <!-- Main Content Area -->
    <div class="flex-1 flex items-center justify-between px-8 py-8 gap-8">
      <!-- Webcam Frame -->
      <div class="w-2/3 aspect-video relative group">
        <!-- Outer glow container -->
        <div class="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
             style="background: radial-gradient(circle, rgba(167, 110, 155, 0.1) 0%, transparent 70%)">
        </div>

        <!-- Main frame with border -->
        <div class="absolute inset-0 border-2 rounded-lg overflow-hidden"
             style="background: linear-gradient(90deg, #671E51, #E63946, #671E51, #E63946, #671E51) border-box;
                    border-image: linear-gradient(90deg, #671E51, #E63946, #671E51, #E63946, #671E51) 1;
                    box-shadow: 0 0 30px rgba(230, 57, 70, 0.2), inset 0 0 30px rgba(230, 57, 70, 0.05);
                    animation: slideColor 3s ease-in-out infinite;
                    background-size: 200% 100%;">

          <!-- Webcam placeholder -->
          <div class="w-full h-full bg-gradient-to-br from-slate-900 via-black to-black flex items-center justify-center relative">
            <!-- Grid background effect -->
            <div class="absolute inset-0 opacity-5"
                 style="background-image: linear-gradient(rgba(183, 111, 155, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(183, 111, 155, 0.5) 1px, transparent 1px);
                        background-size: 50px 50px;">
            </div>

            <!-- Placeholder content -->
            <div class="relative text-center z-10">
              <div class="text-green-500 text-sm opacity-50 mb-3">
                [ CAM_FEED_ACTIVE ]
              </div>
              <div class="text-[#B76F9B] text-xs opacity-40">
                Webcam / Video Stream
              </div>
            </div>
          </div>

          <!-- Corner accents -->
          <div class="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#671E51] opacity-50"></div>
          <div class="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#671E51] opacity-50"></div>
          <div class="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#671E51] opacity-50"></div>
          <div class="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#671E51] opacity-50"></div>
        </div>
      </div>

      <!-- Chat Frame -->
      <div class="w-1/3 h-full relative group">
        <!-- Outer glow container -->
        <div class="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
             style="background: radial-gradient(circle, rgba(167, 110, 155, 0.1) 0%, transparent 70%)">
        </div>

        <!-- Main frame with border -->
        <div class="absolute inset-0 border-2 border-[#671E51] rounded-lg overflow-hidden flex flex-col"
             style="box-shadow: 0 0 30px rgba(103, 30, 81, 0.2), inset 0 0 30px rgba(103, 30, 81, 0.05)">

          <!-- Chat header -->
          <div class="border-b border-[#671E51] border-opacity-20 px-4 py-3">
            <div class="text-xs text-[#B76F9B] opacity-60 tracking-widest">
              CHAT_FEED
            </div>
          </div>

          <!-- Chat content area -->
          <div class="flex-1 bg-gradient-to-br from-slate-900 via-black to-black overflow-y-auto relative p-4">
            <!-- Grid background effect -->
            <div class="absolute inset-0 opacity-5"
                 style="background-image: linear-gradient(rgba(183, 111, 155, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(183, 111, 155, 0.5) 1px, transparent 1px);
                        background-size: 30px 30px;">
            </div>
          </div>

          <!-- Chat input area -->
          <div class="border-t border-[#671E51] border-opacity-20 px-4 py-3">
            <div class="text-xs text-gray-600 opacity-50">
              &gt; type message...
            </div>
          </div>

          <!-- Corner accents -->
          <div class="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#671E51] opacity-50"></div>
          <div class="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#671E51] opacity-50"></div>
          <div class="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#671E51] opacity-50"></div>
          <div class="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#671E51] opacity-50"></div>
        </div>
      </div>
    </div>

    <!-- Separator Line -->
    <div class="px-8 h-px" style="background: linear-gradient(90deg, transparent, rgba(183, 111, 155, 0.2), transparent)"></div>

    <!-- Bottom Info Section -->
    <div class="px-8 py-6 space-y-4">
      <!-- Terminal Text -->
      <div class="text-xs text-[#B76F9B] opacity-60 tracking-wide">
        &gt; terminal / chat vibes
      </div>

      <!-- Status Indicator -->
      <div class="flex items-center gap-3">
        <div class="font-mono text-sm text-white">
          <span class="text-gray-500">[</span><span class="text-[#A76E9B]">STATUS</span><span class="text-gray-500">:</span>
          <span class="text-[#B76F9B] font-bold">{{ status }}</span><span class="text-gray-500">]</span>
        </div>
        <div class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
      </div>

      <!-- Footer Info -->
      <div class="text-xs text-gray-600 opacity-50 pt-2">
        Press 'H' for help • Stream is live
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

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

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.border-animate {
  animation: borderPulse 3s ease-in-out infinite;
}
</style>
