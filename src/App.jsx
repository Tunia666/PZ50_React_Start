import WelcomeMessage from "./components/WelcomeMessage.jsx";

// TODO 1: создайте переменные studentName и courseName
const studentName = "Калинин_Кирюхин";
const courseName = "React";

export default function App() {
  return (
    <main className="shell">
      <p className="eyebrow">React / начало</p>
     
      <h1>Мой первый проект на React</h1>
      <p className="lead">Меня зовут {studentName}. Я изучаю {courseName}.</p>
      <section className="panel">
        <h2>Изучаемые технологии</h2>
       
        <ul>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
        </ul>
        
        <WelcomeMessage />
      </section>
    </main>
  );
}