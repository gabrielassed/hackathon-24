import { useNavigate } from 'react-router-dom';
import { Button, Form, Panel } from 'rsuite';
import { useStore } from '../../store';

export function Login() {
  const { authenticateUser } = useStore();
  const navigate = useNavigate();

  function handleLogin() {
    authenticateUser('foo-bar');
    navigate('/');
  }

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
      }}
    >
      <Panel bordered style={{ width: 400 }}>
        <Form fluid>
          <Form.Group>
            <label>E-mail</label>
            <Form.Control name="email" />
          </Form.Group>
          <Form.Group>
            <label>Senha</label>
            <Form.Control name="password" type="password" />
          </Form.Group>
          <Form.Group>
            <Button appearance="primary" onClick={handleLogin}>
              Login
            </Button>
          </Form.Group>
        </Form>
      </Panel>
    </div>
  );
}
