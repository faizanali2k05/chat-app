import Chat from './components/Chat'
import './App.css'
import { Container } from 'react-bootstrap'
import logo from './assets/logo.svg'

function App() {
  return (
    <div className="App">
      <nav className="navbar-custom">
        <Container>
          <a href="#home" className="navbar-brand-custom">
            <img
              alt="logo"
              src={logo}
              width="42"
              height="42"
              className="logo-img"
            />
            ChatFlow
          </a>
        </Container>
      </nav>
      <Container>
        <Chat />
      </Container>
    </div>
  )
}

export default App
