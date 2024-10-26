import { Icon } from '@rsuite/icons';
import { useState } from 'react';
import {
  FaArrowLeft,
  FaArrowRight,
  FaFaceSmileBeam,
  FaGauge,
} from 'react-icons/fa6';
import { useNavigate } from 'react-router-dom';
import {
  IconButton,
  Nav,
  Sidebar as SidebarComponent,
  Sidenav,
  Stack,
} from 'rsuite';
import { useStore } from '../../store';
import './style.scss';

const NavToggle = ({ expand, onChange }) => {
  return (
    <Stack
      className="nav-toggle"
      justifyContent={expand ? 'flex-end' : 'center'}
    >
      <IconButton
        onClick={onChange}
        appearance="subtle"
        size="lg"
        icon={expand ? <FaArrowLeft /> : <FaArrowRight />}
      />
    </Stack>
  );
};

const routes = [
  {
    name: 'Dashboard',
    icon: FaGauge,
    url: '/',
  },
  {
    name: 'Medidor',
    icon: FaFaceSmileBeam,
    url: '/meter',
  },
];

export function Sidebar() {
  const { isLogged } = useStore();
  const [expand, setExpand] = useState(true);
  const navigate = useNavigate();

  if (!isLogged) {
    return null;
  }

  return (
    <div className="sidebar-container">
      <SidebarComponent
        className="custom-sidebar"
        width={expand ? 260 : 56}
        collapsible
      >
        <Sidenav expanded={expand} appearance="subtle">
          <Sidenav.Body>
            <Nav>
              {routes.map((route, index) => (
                <Nav.Item
                  key={index}
                  eventKey={route.url}
                  icon={<Icon as={route.icon} />}
                  onClick={() => navigate(route.url)}
                >
                  {route.name}
                </Nav.Item>
              ))}
            </Nav>
          </Sidenav.Body>
        </Sidenav>
        <NavToggle expand={expand} onChange={() => setExpand(!expand)} />
      </SidebarComponent>
    </div>
  );
}
