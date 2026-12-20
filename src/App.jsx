import WelcomeMessage from "./components/WelcomeMessage.jsx";

const studentName = "Илья";
const courseName = "веб-разработку на React";

export default function App() {
  return (
    <main className="shell">
      <p className="eyebrow">React / начало</p>
      <h1>Первое приложение на React</h1>
      <p className="lead">
        Меня зовут {studentName}. Я изучаю {courseName}.
      </p>
      <section className="panel">
        <h2>Изучаемые технологии</h2>
        <ul>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript и React</li>
        </ul>
        <WelcomeMessage />
      </section>
    </main>
  );
}
