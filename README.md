# LeagueStats

A League of Legends champion tracking website that provides meta data, usefulness metrics, and a custom build creator.

## Features

- **Champion Database**: Browse all current League of Legends champions with live data from Riot's Data Dragon.
- **Detailed Analytics**: View champion lore, abilities, base stats, and performance metrics (winrate, pickrate, tier).
- **Usefulness Score**: A custom-calculated score (0-100) indicating a champion's current effectiveness in the meta.
- **Custom Build Creator**: Create and save your own item builds for any champion.
- **Build Management**: View and manage your saved custom builds in a dedicated dashboard.

## Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Data Source**: [Riot Games Data Dragon](https://developer.riotgames.com/docs/lol#data-dragon)
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd leaguestats
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Development

To build the project for production:
```bash
npm run build
```

To run the production server:
```bash
npm run start
```

## Data Note

Winrate, pickrate, and tier data are currently simulated based on common meta trends. Item and champion data are fetched live from the official Riot Games Data Dragon API.
