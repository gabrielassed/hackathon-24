import { BrowserRouter } from 'react-router-dom';
import { Container } from 'rsuite';
import { Sidebar } from './components/Sidebar';
import { Router } from './routes';

function App() {
  return (
    <Container>
      <BrowserRouter>
        <Sidebar />
        <Router />
      </BrowserRouter>
    </Container>
  );
}

export default App;
