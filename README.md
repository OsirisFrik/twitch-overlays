# Twitch Stream Overlays

A customizable web-based overlay application for Twitch streams. Create multiple overlay scenes that you can use directly in OBS or other streaming software.

## ✨ Features

- **Multiple overlay scenes**: Coding stream, gameplay, starting soon, ending, and more
- **Twitch integration**: Fetches live channel information (title, current game)
- **Responsive design**: Optimized for different resolutions
- **Modern UI**: Futuristic interface with Tailwind CSS v4
- **Easy deployment**: Ready for Vercel

## 🚀 Quick Start

### Prerequisites

- Node.js 16+
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone <your-repo>
cd twitch-overlays

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Open `http://localhost:5173` in your browser. The app will auto-reload when you make changes.

### Production Build

```bash
npm run build
```

Compiled files will be generated in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 🎬 Using the Overlays

Each overlay is available at a different route:

- `/coding-stream` — Overlay for programming streams
- `/gameplay` — Overlay for gaming/gameplay
- `/starting-soon` — "Coming soon" screen
- `/ending` — Stream ending screen
- `/brb` — "Be right back" screen

### Setting up in OBS

1. Open OBS Studio
2. Create a new **Browser** source in your scene
3. Enter the overlay URL: `http://localhost:5173/coding-stream`
   - For production: `https://your-domain.com/coding-stream`
4. Set the width (1920px) and height (1080px) as needed

### Passing Channel Information

Pass your channel name as a query parameter:

```
http://localhost:5173/coding-stream?channel=yourchannel
```

This will make the overlay automatically fetch your channel's title and current game from Twitch.

## 📁 Project Structure

```
src/
├── main.ts                 # Application entry point
├── App.vue                 # Root component
├── style.css              # Global styles (Tailwind)
├── router/
│   └── index.ts           # Route definitions
├── overlays/              # Overlay components
│   ├── CodingStreamOverlay.vue
│   ├── GameplayOverlay.vue
│   ├── StartingSoonOverlay.vue
│   ├── EndingOverlay.vue
│   └── BrbOverlay.vue
├── components/            # Reusable components
├── libs/
│   └── twitch.ts          # Twitch API utilities
└── assets/               # Images and static resources
```

## 🔧 Technologies

- **Vue 3** — Progressive JavaScript framework
- **TypeScript** — Type-safe development
- **Vite** — Fast bundler and dev server
- **Tailwind CSS v4** — Utility-first CSS framework
- **Vue Router v5** — Client-side routing

## 📝 Environment Variables

No environment variables are required for development. For production:

- Ensure Twitch API URLs (in `src/libs/twitch.ts`) are accessible
- Configure `BASE_URL` in `vite.config.ts` if hosting under a non-root path

## 🚢 Deployment

### To Vercel

The project includes a preconfigured `vercel.json`:

```bash
npm run build
vercel
```

Vercel will automatically detect the configuration and deploy correctly.

### Other Hosting

For any static hosting:

1. Run `npm run build`
2. Deploy the `dist/` folder
3. Configure your server to redirect all routes to `index.html` (for Vue Router support)

## 🎨 Customization

### Adding New Overlays

1. Create a new file in `src/overlays/MyOverlay.vue`
2. Register the route in `src/router/index.ts`:
   ```typescript
   {
     path: '/my-overlay',
     name: 'MyOverlay',
     component: () => import('../overlays/MyOverlay.vue'),
   }
   ```
3. Access it at `http://localhost:5173/my-overlay`

### Changing Colors and Styles

Overlays use Tailwind CSS classes. Modify color values in the component `class` attributes:

- Primary color: `#671E51` (dark purple)
- Secondary color: `#E63946` (red)
- Other colors can be adjusted directly in Tailwind utilities

## 📞 Support

For issues or suggestions, open an issue in the repository.

## 📄 License

This project is open source.
