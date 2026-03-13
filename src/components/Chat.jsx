import React, { useState, useEffect } from 'react'
import MessageList from './MessageList'
import SendMessage from './SendMessage'
import { Row, Col, Form, Card, Button } from 'react-bootstrap'

export default function Chat() {
  const [user, setUser] = useState('You')
  const [theme, setTheme] = useState(() =>
    typeof window !== 'undefined' ? localStorage.getItem('theme') || 'black' : 'black'
  )

  useEffect(() => {
    try {
      document.documentElement.setAttribute('data-theme', theme)
      localStorage.setItem('theme', theme)
    } catch (e) {
      // ignore
    }
  }, [theme])

  return (
    <div className="chat">
      <div className="theme-toggle">
        <Button size="sm" variant="light" className={theme === 'black' ? 'active' : ''} onClick={() => setTheme('black')}>Black</Button>
        <Button size="sm" variant="light" className={theme === 'white' ? 'active' : ''} onClick={() => setTheme('white')}>White</Button>
        <Button size="sm" variant="light" className={theme === 'blue' ? 'active' : ''} onClick={() => setTheme('blue')}>Blue</Button>
      </div>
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
