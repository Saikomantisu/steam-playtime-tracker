# Steam Playtime Tracker

A modern, responsive web application to track and visualize your Steam playtime statistics. Built with React, Vite, and Netlify Edge Functions.

[![Netlify Status](https://api.netlify.com/api/v1/badges/22dfd2e1-a325-4427-b1ad-eaab237e057b/deploy-status)](https://app.netlify.com/projects/steam-playtime-tracker/deploys)

## Features

- 🎮 **Track Playtime**: View your total playtime for all your Steam games.
- ⚡ **Fast & Responsive**: Built with Vite and React for optimal performance.
- 🔒 **Secure**: Uses Netlify Edge Functions to securely handle API keys, keeping them hidden from the client.
- 🎨 **Modern UI**: Styled with Tailwind CSS for a sleek, dark-themed aesthetic.

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS
- **Backend**: Netlify Edge Functions (Deno)
- **API**: Steam Web API

## Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v20+ or v24)
- [Netlify CLI](https://docs.netlify.com/cli/get-started/) (for local development)
  ```bash
  npm install -g netlify-cli
  ```

## Installation

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd steam-playtime-tracker-vite
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Environment Configuration:**
    Create a `.env` file in the root directory and add your Steam Web API key and URL. You can get an API key from [Steam Community](https://steamcommunity.com/dev/apikey).

    ```env
    STEAM_WEB_API_KEY=your_steam_api_key_here
    STEAM_WEB_URL=http://api.steampowered.com/IPlayerService/GetOwnedGames/v0001/
    ```

## Running Locally

To run the application locally with full functionality (including the Edge Function), use the Netlify CLI:

```bash
netlify dev
```

This will start a local development server (usually at `http://localhost:8888`) that proxies requests to the Edge Function correctly.

> **Note:** Running `npm run dev` or `vite` directly will start the frontend, but the API calls to `/api/games` will fail because the Edge Function environment is not active.

## Deployment

This project is configured for seamless deployment on **Netlify**.

1.  **Push to GitHub/GitLab/Bitbucket:**
    Ensure your code is pushed to a remote repository.

2.  **Connect to Netlify:**

    - Log in to your [Netlify account](https://app.netlify.com/).
    - Click "Add new site" -> "Import an existing project".
    - Select your repository.

3.  **Configure Build Settings:**

    - **Build command:** `npm run build`
    - **Publish directory:** `dist`
    - Netlify will automatically detect these settings from the `netlify.toml` file.

4.  **Set Environment Variables:**
    In the Netlify dashboard for your site, go to **Site settings > Environment variables** and add the following:

    - `STEAM_WEB_API_KEY`: Your Steam Web API Key
    - `STEAM_WEB_URL`: `http://api.steampowered.com/IPlayerService/GetOwnedGames/v0001/`

5.  **Deploy:**
    Click "Deploy site". Netlify will build your site and deploy the Edge Functions.

## Project Structure

- `/src`: React frontend code.
- `/netlify/edge-functions`: Backend logic (API proxy).
- `netlify.toml`: Netlify configuration file.
