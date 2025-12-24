import { Container } from "react-bootstrap";
import ScoreBoard from "./ScoreBoard";
import CardList from "./CardList";
import { useState, useEffect } from "react";
import { shuffleCards } from "../utilities/shuffleCards";
import Dialogue from "./Dialogue";

const Game = () => {
  const [currentScore, setCurrentScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [chosenCardsArr, setChosenCardsArr] = useState([]);
  const [pokemonsData, setPokemonsData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogueShow, setIsDialogueShow] = useState(false);
  const [lastScore, setLastScore] = useState(0);

  const pokemonIDs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

  useEffect(() => {
    async function fetchPokemonData(){
      setIsLoading(true);
      try {
          const data = await Promise.all(
            pokemonIDs.map(async (id) => {
              const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
              if (!res.ok){
                throw new Error("Could not fetch resource");
              }
              return await res.json();
            })
          )
          
          const formattedData = data.map((pokemon) => ({
            id: pokemon.id,
            name: pokemon.name,
            imgUrl: pokemon.sprites.front_default,
          }));

          setPokemonsData(formattedData);
      
      } catch(error){
          console.error(error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchPokemonData();
  }, [])

  function handleCardClick(cardID){
    //check in chosenCardsArr to see if the id is repeated
    if (chosenCardsArr.indexOf(cardID) !== -1){
        //game over
        setIsDialogueShow(true);
        //reset game
        resetGame();
        return;
    } else {
        //increase score, add the new card to the chosenCardsArr
        setCurrentScore((prevScore) => prevScore + 1);
        setChosenCardsArr((prevCards) => [...prevCards, cardID]);
        //create a copy of the cards list and shuffle it
        setPokemonsData((prev) => {
            const pokemonsDataCopied = JSON.parse(JSON.stringify(prev));
            shuffleCards(pokemonsDataCopied);
            return pokemonsDataCopied;
        });
    }
  }
  
  function resetGame(){
    setLastScore(currentScore);
    if (currentScore > bestScore){
      setBestScore(currentScore);
    }
    setCurrentScore(0);
    setChosenCardsArr([]);
    setPokemonsData((prev) => {
      const pokemonsDataCopied = JSON.parse(JSON.stringify(prev));
        shuffleCards(pokemonsDataCopied);
        return pokemonsDataCopied;
    });
  }

  function handleDialogueClose(){
    setIsDialogueShow(false);
  }

  return (
    <div>
      <Container>
        <Dialogue show={isDialogueShow} handleClose={handleDialogueClose} score={lastScore}/>
        <ScoreBoard currentScore={currentScore} bestScore={bestScore}/>
        <CardList pokemonsData={pokemonsData} isLoading={isLoading} handleCardItemsClick={handleCardClick}/>
      </Container>
    </div>
  )
}

export default Game
