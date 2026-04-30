import React, { useState } from 'react'
import { useMutation } from 'convex/react'
import { api } from '../../convex/_generated/api'
import { InputGroup, FormControl, Button, Form } from 'react-bootstrap'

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
    <Form onSubmit={handleSubmit} className="send-message">
      <InputGroup>
        <FormControl
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
        />
        <Button type="submit" variant="primary">
          Send
        </Button>
      </InputGroup>
    </Form>
  )
}
