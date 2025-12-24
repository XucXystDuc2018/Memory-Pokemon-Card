const ScoreBoard = ({currentScore, bestScore}) => {
  return (
    <div className='d-flex flex-column'>
      <span><img src="/imgs/pokeball_png.png" alt="pokeball" width="30px" height="30px" style={{marginRight: "10px"}}/>Score: {currentScore}</span>
      <span><img src="/imgs/pikachu.png" alt="pikachu" width="40px" style={{marginRight: "4px"}}/>Best score: {bestScore}</span>
    </div>
  )
}

export default ScoreBoard
