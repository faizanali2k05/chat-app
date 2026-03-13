import React, { useState } from 'react'
import MessageList from './MessageList'
import SendMessage from './SendMessage'
import { Row, Col, Form, Card } from 'react-bootstrap'

export default function Chat() {
  const [user, setUser] = useState('You')

  return (
    <div className="chat">
      <Card className="mb-3">
        <Card.Body>
          <Form>
            <Form.Group controlId="userName">
              <Form.Label className="mb-0">Name</Form.Label>
              <Form.Control
                value={user}
                onChange={(e) => setUser(e.target.value)}
                placeholder="Your display name"
              />
            </Form.Group>
          </Form>
        </Card.Body>
      </Card>

      <Row>
        <Col xs={12} md={12}>
          <MessageList />
        </Col>
      </Row>

      <Row className="mt-3">
        <Col>
          <SendMessage user={user} />
        </Col>
      </Row>
    </div>
  )
}
