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
          <div className="empty-state">
            <p>No messages yet. Start the conversation!</p>
          </div>
        ) : (
          <ListGroup variant="flush">
            {messages.map((m) => (
              <ListGroup.Item key={m._id}>
                <div className="message-bubble">
                  <strong>{m.user}</strong>
                  <span>{m.text}</span>
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </Card.Body>
    </Card>
  )
}
