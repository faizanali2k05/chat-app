import React from 'react'
import { useQuery } from 'convex/react'
import { api } from '../../convex/_generated/api'
import { Card, ListGroup } from 'react-bootstrap'

export default function MessageList() {
  const messages = useQuery(api.messages.getMessages) || []

  return (
    <Card className="message-list">
      <Card.Body>
        <Card.Title>Messages</Card.Title>
        {messages.length === 0 ? (
          <p>No messages yet.</p>
        ) : (
          <ListGroup variant="flush">
            {messages.map((m) => (
              <ListGroup.Item key={m._id?.toString() || Math.random()}>
                <strong>{m.user}:</strong> {m.text}
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </Card.Body>
    </Card>
  )
}
