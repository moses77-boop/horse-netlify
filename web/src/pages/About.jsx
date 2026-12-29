export default function About() {
  return (
    <>
      <h1>About</h1>
      <p>
        Horse API is a small JSON API of horses and horse breeds, with a website for trying
        it out.
      </p>

      <h2>How it is built</h2>
      <p>The API runs on Netlify Functions. The website is built with React and Vite.</p>

      <h2>Where the data comes from</h2>
      <p>
        The data is kept in two CSV files, one for breeds and one for horses, which a script
        turns into the data the API serves.
      </p>
    </>
  )
}
