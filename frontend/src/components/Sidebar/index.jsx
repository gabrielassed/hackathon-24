import { Icon } from '@rsuite/icons';
import { useState } from 'react';
import { FaArrowLeft, FaArrowRight, FaGauge } from 'react-icons/fa6';
import { IconButton, Nav, Sidebar as SidebarComponent, Sidenav, Stack } from 'rsuite';
import { useStore } from '../../store';
import './style.scss';

  const NavToggle = ({ expand, onChange }) => {
    return (
      <Stack className="nav-toggle" justifyContent={expand ? 'flex-end' : 'center'}>
        <IconButton
          onClick={onChange}
          appearance="subtle"
          size="lg"
          icon={expand ? <FaArrowLeft /> : <FaArrowRight />}
        />
      </Stack>
    );
  };

export function Sidebar() {
    const { isLogged } = useStore();
    const [expand, setExpand] = useState(true);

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
                <Sidenav
                    expanded={expand}
                    appearance="subtle"
                >
                    <Sidenav.Body>
                        <Nav>
                            <Nav.Item icon={<Icon as={FaGauge} />}>
                                Dashboard
                            </Nav.Item>
                        </Nav>
                    </Sidenav.Body>
                </Sidenav>
                <NavToggle expand={expand} onChange={() => setExpand(!expand)} />
            </SidebarComponent>
        </div>
    )
}

