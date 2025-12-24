import Game from "./components/Game"

function App() {
  return (
    <>
      <header className="my-4 ms-5 fw-bold" style={{}}>
        <h1 className="">Memory Card Game</h1>
        <span className="fst-italic">Can you remember what you chose? Get point by clicking on an image but don't click on any more than once</span>
      </header>
      <main>
        <Game/>
      </main>
    </>
  )
}

export default App
