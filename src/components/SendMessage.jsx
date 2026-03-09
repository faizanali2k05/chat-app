import React, { useState } from 'react'
import { useMutation } from 'convex/react'
import { api } from '../../convex/_generated/api'

export default function SendMessage({ user = 'Anonymous' }) {
  const [text, setText] = useState('')
  const sendMessage = useMutation(api.messages.sendMessage)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!text.trim()) return
    await sendMessage({ user, text })
    setText('')
  }

  return (
    <form onSubmit={handleSubmit} className="send-message">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type a message"
      />
      <button type="submit">Send</button>
    </form>
  )
}
