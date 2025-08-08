import { useContext } from 'react';
import { FilmContext } from '../context/FilmContext';

export default function Error() {
  const { filmState } = useContext(FilmContext);
  return(
    <div className="text-center mt-4 p-4 bg-red-100 text-red-700">ERROR: {filmState.error}</div>
  ); 
}