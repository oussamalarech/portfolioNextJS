export default function Projects() {
  const projects = [
    { title: "Todo App", description: "A simple React app to manage tasks." },
    { title: "Movie App", description: "A movie browsing app using API data." },
  ];

  return (
    <main style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>My Projects</h1>
      {projects.map((p, i) => (
        <div key={i} style={{ marginTop: "20px" }}>
          <h3>{p.title}</h3>
          <p>{p.description}</p>
        </div>
      ))}
    </main>
  );
}
