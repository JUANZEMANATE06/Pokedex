import React, { useState, useEffect } from 'react';
import axios from 'axios';
import PokemonCard from './components/PokemonCard';
import PokemonDetail from './components/PokemonDetail';
import type { Pokemon, PokemonListResponse } from './types/pokemon.ts';
import './App.css';

const App: React.FC = () => {
  const [pokemonList, setPokemonList] = useState<PokemonListResponse['results']>([]);
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);
  const [searchTerm, setSearchTerm] = useState(''); // Estado para el buscador

  useEffect(() => {
    const fetchPokemonList = async () => {
      try {
        const response = await axios.get<PokemonListResponse>('https://pokeapi.co/api/v2/pokemon?limit=151');
        setPokemonList(response.data.results);
      } catch (error) {
        console.error('Error al obtener la lista de Pokémon:', error);
      }
    };
    fetchPokemonList();
  }, []);

  const handleCardClick = (pokemon: Pokemon) => {
    setSelectedPokemon(pokemon);
  };

  const handleBackClick = () => {
    setSelectedPokemon(null);
  };

  // Filtrar la lista según el término de búsqueda
  const filteredPokemonList = pokemonList.filter(pokemon =>
    pokemon.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App">
      <h1>Mi Pokédex</h1>
      {!selectedPokemon && (
        <input
          type="text"
          placeholder="Buscar Pokémon..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          style={{ marginBottom: '20px', padding: '8px', fontSize: '16px' }}
        />
      )}
      {selectedPokemon ? (
        <PokemonDetail pokemon={selectedPokemon} onBack={handleBackClick} />
      ) : (
        <div className="pokemon-grid">
          {filteredPokemonList.map(pokemon => (
            <PokemonCard 
              key={pokemon.name} 
              pokemonInfo={pokemon} 
              onClick={handleCardClick}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default App;