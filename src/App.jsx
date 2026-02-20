import { useGatewayBroadcast } from './hooks/useGatewayBroadcast'

function App() {
  // Listen for both default and pharmacy-notifications (must match admin "Event Name")
const { lastMessage, connected, messages } = useGatewayBroadcast(['receive-message', 'pharmacy-notifications'])

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="text-2xl font-semibold">Realtime Gateway – Frontend</h1>

        <div
          className={`rounded-lg border px-4 py-3 ${
            connected
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
              : 'border-red-500/40 bg-red-500/10 text-red-200'
          }`}
        >
          <span className="inline-block w-2 h-2 rounded-full mr-2 bg-current animate-pulse" />
          {connected ? 'Connected to gateway' : 'Disconnected'}
        </div>

        <section>
          <h2 className="text-lg font-medium text-gray-300 mb-2">Broadcasts received</h2>
          {messages.length === 0 ? (
            <p className="text-gray-500 text-sm">
              Send a broadcast from the admin dashboard (http://localhost:6001/admin) to see events here.
            </p>
          ) : (
            <ul className="space-y-3">
              {messages.map((msg) => (
                <li
                  key={msg.id}
                  className="rounded-lg border border-gray-800 bg-gray-900/50 p-4 text-sm"
                >
                  <div className="text-gray-500 text-xs mb-1">
                    {msg.timestamp ? new Date(msg.timestamp).toLocaleString() : '—'}
                  </div>
                  <div className="text-gray-200">
                    {typeof msg.content === 'string' ? msg.content : JSON.stringify(msg.content)}
                  </div>
                  {msg.from && (
                    <div className="text-gray-500 text-xs mt-1">from: {msg.from}</div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>

        {lastMessage && (
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-4">
            <div className="text-amber-400 font-medium text-sm mb-1">Latest payload</div>
            <pre className="text-xs text-gray-300 overflow-x-auto">
              {JSON.stringify(lastMessage, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
