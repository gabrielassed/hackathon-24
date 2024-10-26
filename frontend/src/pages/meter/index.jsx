import { useEffect, useState } from 'react';
import { FaArrowLeft, FaArrowRight, FaFloppyDisk } from 'react-icons/fa6';
import { Button, FlexboxGrid, Panel, Progress } from 'rsuite';
import axios from '../../helpers/axios';
import './styles.scss';

const options = [
  { value: 1, text: 'Discordo completamente' },
  { value: 2, text: 'Discordo moderadamente' },
  { value: 3, text: 'Discordo minimamente' },
  { value: 4, text: 'Concordo minimamente' },
  { value: 5, text: 'Concordo moderadamente' },
  { value: 6, text: 'Concordo completamente' },
];

function prepareProgress(data) {
  const newData = [];
  data.forEach((item) => {
    newData.push({
      ...item,
      answer: null,
    });
  });
  return newData;
}

function Question({ currentQuestion, progress, setProgress }) {
  const text = progress[currentQuestion].text;
  const selected = progress[currentQuestion].answer;

  function handleClick(index) {
    const newProgress = [...progress];
    newProgress[currentQuestion].answer = index;
    setProgress(newProgress);
  }

  return (
    <Panel header={text} bordered>
      {options.map((option) => (
        <Button
          key={option.value}
          block
          appearance={option.value === selected ? 'primary' : 'default'}
          onClick={() => handleClick(option.value)}
        >
          {option.text}
        </Button>
      ))}
    </Panel>
  );
}

function ShowScore({ score }) {
  const integerScore = Math.floor(score);
  let result;

  if (integerScore < 3) {
    result = `Se você respondeu honestamente e obteve esse score
baixo, recomendamos que procure observar seu estilo de
vida e procure ajuda profissional para compreender melhor
esses sentimentos e estabelecer uma avaliação mais
apurada desse momento.`;
  } else if (integerScore < 5) {
    result = `Um score entre 3 e 5 pode ser uma média numérica exata
de suas respostas de felicidade e infelicidade. Fortaleça,
ainda mais, estes sentimentos com estilo de vida saudável,
alimentação, laser, trabalho, atividades físicas e relações
humanas afetivas e próximas, para se tornar uma pessoa
ainda mais feliz.`;
  } else {
    result = `Se sentir feliz tem mais benefícios do que apenas sentir-se
bem, porque a felicidade está relacionada a saúde, qualidade dos relacionamentos e desempenho acadêmico
e profissional.`;
  }

  return (
    <Panel header="Resultado" bordered>
      <p>
        Sua pontuação foi de <strong>{integerScore}</strong>.
      </p>
      <p>{result}</p>
    </Panel>
  );
}

export function Meter() {
  const [progress, setProgress] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(null);

  useEffect(() => {
    async function fetchProgress() {
      const { data } = await axios.get('/form/get-all-questions/');
      setProgress(prepareProgress(data));
    }
    fetchProgress();
  }, []);

  async function handleSave() {
    const answers = progress.map((item) => ({
      question: item.id,
      answer: item.answer,
    }));
    const { data } = await axios.post('/form/submit-answers/', answers);
    if (data.success) {
      setScore(data.score);
    } else {
      alert('Erro ao salvar respostas! Tente novamente.');
    }
  }

  if (!progress) {
    return 'Carregando...';
  }

  if (score) {
    return <ShowScore score={score} />;
  }

  const percentage = Math.floor(
    (progress.filter((item) => item.answer).length / progress.length) * 100
  );

  const allAnswered = progress.every((item) => item.answer);

  return (
    <div className="meter-container">
      {!progress ? (
        'Carregando...'
      ) : (
        <>
          <Progress.Line percent={percentage} />
          <Question
            currentQuestion={currentQuestion}
            progress={progress}
            setProgress={setProgress}
          />
          <FlexboxGrid justify="space-between" className="mt-1">
            <Button
              disabled={currentQuestion === 0}
              onClick={() => setCurrentQuestion(currentQuestion - 1)}
            >
              <FaArrowLeft className="mr-1" />
              Anterior
            </Button>
            <Button
              appearance="primary"
              disabled={!allAnswered}
              onClick={handleSave}
            >
              <FaFloppyDisk className="mr-1" />
              Salvar
            </Button>
            <Button
              appearance="primary"
              onClick={() =>
                setProgress(
                  progress.map((item) => ({
                    ...item,
                    answer: Math.floor(Math.random() * 6) + 1,
                  }))
                )
              }
            >
              Randomizar
            </Button>
            <Button
              disabled={currentQuestion === progress.length - 1}
              onClick={() => setCurrentQuestion(currentQuestion + 1)}
            >
              Próxima
              <FaArrowRight className="ml-1" />
            </Button>
          </FlexboxGrid>
        </>
      )}
    </div>
  );
}
