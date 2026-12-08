import WelcomeMessage from "./components/WelcomeMessage.jsx";
// TODO 1: создайте переменные studentName и courseName
const studentName = "Мухамедов и Завьялов"
const courseName = "веб-разработку"
export default function App() {
  return <main className="shell">
    <p className="eyebrow">React / начало</p>
    {/* TODO 2: измените заголовок */}
    <h1>Курс веб-разработки</h1>
    <p className="lead">Нас зовут {studentName}. Мы изучаем {courseName}.</p>
    <section className="panel">
      <h2>Изучаемые технологии</h2>
      {/* TODO 3: добавьте список из трёх технологий */}
      <ul><li>HTML</li></ul>
      <ul><li>JS</li></ul>
      <ul><li>CSS</li></ul>
      {/* TODO 4: завершите компонент WelcomeMessage */}
      <WelcomeMessage />
    </section>
    <p>Работу выполнили: {studentName} — ПЗ 50 (Основы React)</p>
  </main>;
}
