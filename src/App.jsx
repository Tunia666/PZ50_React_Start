import WelcomeMessage from "./components/WelcomeMessage.jsx";
import FooterNote from "./components/FooterNote.jsx";
// TODO 1: создайте переменные studentName и courseName
const studentName = "Кирилл Поспелов";
const courseName = "основы разработки веб-приложений";
export default function App() {
  return <main className="shell">
    <p className="eyebrow">React / начало</p>
    {/* TODO 2: измените заголовок */}
    <h1>Мой первый React-проект</h1>
    <p className="lead">Меня зовут {studentName}. Я изучаю {courseName}.</p>
    <section className="panel">
      <h2>Изучаемые технологии</h2>
      {/* TODO 3: добавьте список из трёх технологий */}
      <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
      </ul>
      {/* TODO 4: завершите компонент WelcomeMessage */}
      <WelcomeMessage />
    </section>
    <FooterNote />
  </main>;
}
