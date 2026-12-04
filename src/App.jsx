import WelcomeMessage from './components/WelcomeMessage.jsx';
function App() {
  const studentName = 'Gavrilov German';
  const courseName = '09.02.09 Веб-разработка';

  return (
    <div className="container">
      <h1>Мой первый React-проект</h1>

      <p>
        Студент: <strong>{studentName}</strong>
      </p>
      <p>
        Специальность: <strong>{courseName}</strong>
      </p>

      <WelcomeMessage />

      <h2>Изучаемые технологии:</h2>
      <ul>
        <li>HTML и CSS</li>
        <li>JavaScript (ES6+)</li>
        <li>React и Vite</li>
      </ul>

      
    </div>
  );
}

export default App;

