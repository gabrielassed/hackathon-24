import React from 'react';
import { Button } from 'rsuite';
import { useNavigate } from 'react-router-dom';

export function Dashboard() {
  const navigate = useNavigate();

  const handleGoToQuestionario = () => {
    navigate('/questionario');
  };

  const handleGoToGrafico = () => {
    navigate('/grafico'); // Ajustar quando a rota estiver implementada
  };

  const handleGoToIA = () => {
    navigate('/ia'); // Ajustar quando a rota estiver implementada
  };

  const handleGoToCalendario = () => {
    navigate('/calendario'); // Ajustar quando a rota estiver implementada
  };

  return (
    <div style={styles.container}>
      <Button appearance="primary" onClick={handleGoToQuestionario} style={styles.button}>
        Questionário
      </Button>
      <Button appearance="primary" onClick={handleGoToGrafico} style={styles.button}>
        Gráfico
      </Button>
      <Button appearance="primary" onClick={handleGoToIA} style={styles.button}>
        IA
      </Button>
      <Button appearance="primary" onClick={handleGoToCalendario} style={styles.button}>
        Calendário
      </Button>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',  // Organiza os botões verticalmente
    justifyContent: 'center', // Centraliza verticalmente
    alignItems: 'center',     // Centraliza horizontalmente
    height: '100vh',          // Garante que o container ocupe toda a altura da página
  },
  button: {
    width: '200px',           // Largura uniforme para todos os botões
    margin: '10px',           // Espaço entre os botões
  },
};
