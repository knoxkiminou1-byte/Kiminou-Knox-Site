export default function PoemList({ poems }: { poems: { title: string; text: string }[] }) {
  return (
    <div className="grid gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
      {poems.map((poem) => (
        <article key={poem.title}>
          <h3>{poem.title}</h3>
          <p className="mt-4 whitespace-pre-line">{poem.text}</p>
        </article>
      ))}
    </div>
  );
}
