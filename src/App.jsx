import Chat from './components/Chat'
import './App.css'
import { Container, Navbar } from 'react-bootstrap'
import logo from './assets/logo.png'

function App() {
  return (
    <div className="App">
      <Navbar bg="light" expand="md" className="mb-3">
        <Container>
          <Navbar.Brand href="#home">
            <img
              alt="logo"
              src={logo}
              width="36"
              height="36"
              className="d-inline-block align-top me-2"
            />
            Chat App
          </Navbar.Brand>
        </Container>
      </Navbar>
      <Container>
        <Chat />
      </Container>
    </div>
  )
}

export default App
