import WelcomeMessage from "./components/WelcomeMessage.jsx";
import FooterNote from "./components/FooterNote.jsx";

const studentName = "Максим";
const courseName = "веб-разработка";
const technologies = ["React", "Vite", "JSX"];

export default function App() {
  return (
    <main className="shell">
      <p className="eyebrow">React / начало</p>
      <h1>Мой первый React-проект</h1>
      <p className="lead">Меня зовут {studentName}. Я изучаю {courseName}.</p>
      <section className="panel">
        <h2>Изучаемые технологии</h2>
        <ul>
          {technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        <WelcomeMessage />
      </section>
      <FooterNote />
    </main>
  );
}
