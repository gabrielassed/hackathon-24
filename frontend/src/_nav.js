import { cilHistory, cilLightbulb, cilSmile, cilSpeedometer } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import { CNavItem } from '@coreui/react'
import React from 'react'

const _nav = [
  {
    component: CNavItem,
    name: 'Dashboard',
    to: '/dashboard',
    icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Medir Felicidade',
    to: '/medir-felicidade',
    icon: <CIcon icon={cilSmile} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Histórico',
    to: '/historico',
    icon: <CIcon icon={cilHistory} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Conselhos',
    to: '/conselhos',
    icon: <CIcon icon={cilLightbulb} customClassName="nav-icon" />,
    badge: {
      color: 'info',
      text: 'PRO',
    },
  },
]

export default _nav
