import { Container } from 'rsuite';
import { Sidebar } from './components/Sidebar';
import { Router } from './routes';

function App() {
  return (
    <Container>
      <Sidebar />
      <Router />
    </Container>
  );
}

export default App;
