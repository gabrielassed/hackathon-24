import React, { useState } from 'react';
import { Button, Radio, RadioGroup } from 'rsuite';

const perguntas = [
  { id: 1, texto: 'Pergunta 1: Como você se sente hoje?' },
  { id: 2, texto: 'Pergunta 2: Está satisfeito com sua vida?' },
  { id: 3, texto: 'Pergunta 3: Quanto tempo você dedica ao lazer?' },
];

export function Questionario() {
  const [respostas, setRespostas] = useState({});
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const handleRespostaChange = (value, perguntaId) => {
    setRespostas({ ...respostas, [perguntaId]: value });
  };

  const handleProximaPergunta = () => {
    if (currentQuestion < perguntas.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      alert('Questionário finalizado!');
    }
  };

  return (
    <div style={styles.container}>
      <h3>{perguntas[currentQuestion].texto}</h3>
      <RadioGroup
        name={`pergunta-${perguntas[currentQuestion].id}`}
        onChange={(value) => handleRespostaChange(value, perguntas[currentQuestion].id)}
        value={respostas[perguntas[currentQuestion].id] || null}
      >
        <Radio value="1">Resposta 1</Radio>
        <Radio value="2">Resposta 2</Radio>
        <Radio value="3">Resposta 3</Radio>
      </RadioGroup>

      <Button
        style={styles.button}
        onClick={handleProximaPergunta}
        appearance="primary"
      >
        Próxima Pergunta
      </Button>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
  },
  button: {
    marginTop: '20px',
    padding: '10px 20px',
  },
};
