import React, { useState, useEffect } from 'react'
import MessageList from './MessageList'
import SendMessage from './SendMessage'
import { Row, Col, Form, Card, Button } from 'react-bootstrap'

export default function Chat() {
  const [user, setUser] = useState('You')
  const [theme, setTheme] = useState(() =>
    typeof window !== 'undefined' ? localStorage.getItem('theme') || 'dark' : 'dark'
  )

  useEffect(() => {
    try {
      document.documentElement.setAttribute('data-theme', theme)
      localStorage.setItem('theme', theme)
    } catch {
      // storage access may fail
    }
  }, [theme])

  return (
    <div className="chat">
      <div className="theme-toggle">
        <Button size="sm" className={theme === 'dark' ? 'active' : ''} onClick={() => setTheme('dark')}>Dark</Button>
        <Button size="sm" className={theme === 'blue' ? 'active' : ''} onClick={() => setTheme('blue')}>Blue</Button>
        <Button size="sm" className={theme === 'midnight' ? 'active' : ''} onClick={() => setTheme('midnight')}>Midnight</Button>
      </div>
      <Card className="mb-3 user-card">
        <Card.Body>
          <Form>
            <Form.Group controlId="userName">
              <Form.Label className="mb-0">Display Name</Form.Label>
              <Form.Control
                value={user}
                onChange={(e) => setUser(e.target.value)}
                placeholder="Enter your name"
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
