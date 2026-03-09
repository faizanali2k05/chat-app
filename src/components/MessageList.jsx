import React from 'react'
import { useQuery } from 'convex/react'
import { api } from '../../convex/_generated/api'

export default function MessageList() {
  const messages = useQuery(api.messages.getMessages) || []

  return (
    <div className="message-list">
      {messages.length === 0 ? (
        <p>No messages yet.</p>
      ) : (
        <ul>
          {messages.map((m) => (
            <li key={m._id?.toString() || Math.random()}>
              <strong>{m.user}:</strong> {m.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
