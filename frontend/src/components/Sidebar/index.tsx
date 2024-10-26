import { Icon } from '@rsuite/icons';
import { useState } from 'react';
import { FaArrowLeft, FaArrowRight, FaGauge, FaReact } from 'react-icons/fa6';
import { HStack, IconButton, Nav, Sidebar as SidebarComponent, Sidenav, Stack, Text } from 'rsuite';
import './style.scss';

const Brand = ({ expand }) => {
    return (
      <HStack className="page-brand" spacing={12}>
        <FaReact size={26} />
        {expand && <Text>OHC</Text>}
      </HStack>
    );
  };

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
    const [expand, setExpand] = useState(true);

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

