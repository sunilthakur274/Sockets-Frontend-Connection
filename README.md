# Frontend – React + Vite + Tailwind

Listens for **broadcasts** from the Realtime Gateway (Sockets project). Run the gateway first, then this app.

## Stack

- **React 18**
- **Vite 6**
- **Tailwind CSS 3**
- **Socket.IO client** – connects to the gateway and listens for `receive-message` (or the event name you set in the admin).

## Setup

```bash
cd c:\Projects\frontend
npm install
```

## Run

1. Start the **gateway** (in another terminal):

   ```bash
   cd c:\Projects\Sockets
   npm run dev
   ```

2. Start the **frontend**:

   ```bash
   cd c:\Projects\frontend
   npm run dev
   ```

3. Open **http://localhost:5173**. You should see “Connected to gateway”.
4. In the admin (**http://localhost:6001/admin**), send a broadcast. The message appears on the frontend.

## How it works

- **`src/hooks/useGatewayBroadcast.js`** – connects to the gateway and subscribes to the broadcast event (default: `receive-message`). Returns `{ lastMessage, connected, messages }`.
- In dev, the frontend talks to the gateway via Vite’s proxy (`/socket.io` → `http://localhost:6001`), so CORS is not required.
- To point at another gateway, set **`VITE_GATEWAY_URL`** in `.env` (e.g. `VITE_GATEWAY_URL=http://localhost:6001`).

## Build

```bash
npm run build
npm run preview
```

For production, set `VITE_GATEWAY_URL` to your deployed gateway URL.
