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
      answer: 1,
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

export function Meter() {
  const [progress, setProgress] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);

  useEffect(() => {
    async function fetchProgress() {
      const { data } = await axios.get('/form/get-all-questions/');
      setProgress(prepareProgress(data));
    }
    fetchProgress();
  }, []);

  function handleSave() {
    const answers = progress.map((item) => ({
      question: item.id,
      answer: item.answer,
    }));
    axios.post('/form/submit-answers/', answers);
  }

  if (!progress) {
    return 'Carregando...';
  }

  const percentage = (
    (progress.filter((item) => item.answer).length / progress.length) *
    100
  ).toFixed(0);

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
