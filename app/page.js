import Envelope from "./Envelope";
import Flowers from "./Flowers";
import WritingDesk from "./WritingDesk";
import { herName, letters, words } from "./letters";

export default function Home() {
  return (
    <main>
      <Flowers />
      <h1>{herName}</h1>
      <Envelope />

      <h2>Letters for you</h2>
      {letters.map((letter, i) => (
        <details key={i}>
          <summary>{letter.title}</summary>
          <p className="paper">{letter.body}</p>
        </details>
      ))}

      <h2>Words that remind me of you</h2>
      {words.map((word) => (
        <p className="word" key={word[0]}>
          <b>{word[0]}</b> - {word[1]}
        </p>
      ))}

      {/* only shows on my laptop, not on the real site */}
      {process.env.NODE_ENV === "development" && <WritingDesk />}

      <Flowers />
    </main>
  );
}
