import WelcomeMessage from "./components/WelcomeMessage.jsx";
// TODO 1: создайте переменные studentName и courseName
const studentName = "Нас зовут Завьялов Максим и Леонов Дима";
const courseName = "разработчики";
export default function App() {
  return <main className="shell">
    <p className="eyebrow">React / начало</p>
    {/* TODO 2: измените заголовок */}
    <h1>Основы Веб-разработки</h1>
    <p className="lead"> {studentName}. Мы изучаем основы веб-разработки, {courseName}.</p>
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
  </main>;
}
