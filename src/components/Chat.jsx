import React, { useState } from 'react'
import MessageList from './MessageList'
import SendMessage from './SendMessage'

export default function Chat() {
  const [user, setUser] = useState('You')

  return (
    <div className="chat">
      <div className="chat-header">
        <label>
          Name:{' '}
          <input value={user} onChange={(e) => setUser(e.target.value)} />
        </label>
      </div>

      <MessageList />
      <SendMessage user={user} />
    </div>
  )
}
