interface TwitchChannelInfo {
  title: string
  game_name: string
  broadcaster_name: string
  thumbnail_url: string
}

const CLIENT_ID = import.meta.env.VITE_TWITCH_CLIENT_ID || ''
const ACCESS_TOKEN = import.meta.env.VITE_TWITCH_ACCESS_TOKEN || ''

export async function getChannelInfo(channelName: string): Promise<TwitchChannelInfo | null> {
  if (!CLIENT_ID || !ACCESS_TOKEN) {
    console.error('Twitch credentials not configured. Set VITE_TWITCH_CLIENT_ID and VITE_TWITCH_ACCESS_TOKEN in .env')
    return null
  }

  try {
    // First, get the broadcaster ID from the channel name
    const userResponse = await fetch(`https://api.twitch.tv/helix/users?login=${channelName}`, {
      headers: {
        'Client-ID': CLIENT_ID,
        'Authorization': `Bearer ${ACCESS_TOKEN}`
      }
    })

    if (!userResponse.ok) {
      console.error('Failed to fetch user:', userResponse.statusText)
      return null
    }

    const userData = await userResponse.json()
    if (!userData.data || userData.data.length === 0) {
      console.error('Channel not found:', channelName)
      return null
    }

    const broadcasterId = userData.data[0].id

    // Now get channel information
    const channelResponse = await fetch(`https://api.twitch.tv/helix/channels?broadcaster_id=${broadcasterId}`, {
      headers: {
        'Client-ID': CLIENT_ID,
        'Authorization': `Bearer ${ACCESS_TOKEN}`
      }
    })

    if (!channelResponse.ok) {
      console.error('Failed to fetch channel info:', channelResponse.statusText)
      return null
    }

    const channelData = await channelResponse.json()
    if (!channelData.data || channelData.data.length === 0) {
      console.error('Channel data not found')
      return null
    }

    const channel = channelData.data[0]
    return {
      title: channel.title,
      game_name: channel.game_name,
      broadcaster_name: userData.data[0].display_name,
      thumbnail_url: userData.data[0].profile_image_url
    }
  } catch (error) {
    console.error('Error fetching Twitch channel info:', error)
    return null
  }
}

export function getChannelFromQuery(): string | null {
  const params = new URLSearchParams(window.location.search)
  return params.get('channel')
}

export async function getStreamDuration(channelName: string): Promise<string | null> {
  if (!CLIENT_ID || !ACCESS_TOKEN) {
    console.error('Twitch credentials not configured')
    return null
  }

  try {
    // Get user ID first
    const userResponse = await fetch(`https://api.twitch.tv/helix/users?login=${channelName}`, {
      headers: {
        'Client-ID': CLIENT_ID,
        'Authorization': `Bearer ${ACCESS_TOKEN}`
      }
    })

    if (!userResponse.ok) {
      console.error('Failed to fetch user')
      return null
    }

    const userData = await userResponse.json()
    if (!userData.data || userData.data.length === 0) {
      console.error('User not found')
      return null
    }

    const userId = userData.data[0].id

    // Get stream information
    const streamResponse = await fetch(`https://api.twitch.tv/helix/streams?user_id=${userId}`, {
      headers: {
        'Client-ID': CLIENT_ID,
        'Authorization': `Bearer ${ACCESS_TOKEN}`
      }
    })

    if (!streamResponse.ok) {
      console.error('Failed to fetch stream info')
      return null
    }

    const streamData = await streamResponse.json()
    if (!streamData.data || streamData.data.length === 0) {
      console.error('Stream not found or offline')
      return null
    }

    const stream = streamData.data[0]
    const startedAt = new Date(stream.started_at)
    const now = new Date()

    // Calculate duration
    const diffMs = now.getTime() - startedAt.getTime()
    const diffSecs = Math.floor(diffMs / 1000)

    const hours = Math.floor(diffSecs / 3600)
    const minutes = Math.floor((diffSecs % 3600) / 60)
    const seconds = diffSecs % 60

    // Format as HH:MM:SS
    const formattedDuration = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`

    return formattedDuration
  } catch (error) {
    console.error('Error fetching stream duration:', error)
    return null
  }
}
