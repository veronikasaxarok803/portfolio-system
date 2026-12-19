/**
 * Ділить текст заголовка на слова для появи по словах (useIntro і useReveal).
 * Кожне слово — окремий <span data-word>, пробіли лишаються звичайним текстом, тож рядки переносяться як раніше.
 */
export function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\s+)/).map((part, i) =>
        part.trim() === "" ? (
          part
        ) : (
          <span key={i} data-word="" className="inline-block">
            {part}
          </span>
        ),
      )}
    </>
  );
}
