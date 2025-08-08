import { useContext, useState } from 'react';
import { FiEdit, FiTrash2 } from 'react-icons/fi';
import { FilmContext } from '../context/FilmContext';
import EditFilmModal from './EditFilmModal';

export default function Film({film}) {
  const {handleDeleteFilm, handleEditFilm} = useContext(FilmContext);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  return(
   <tr className="hover:bg-gray-50">
    <td className="px-6 py-4 whitespace-nowrap">
      <div className="text-sm font-medium text-gray-900">
        {film.title || 'N/A'}
      </div>
    </td>
    <td className="px-6 py-4 whitespace-nowrap">
      <div className="text-sm font-medium text-gray-700">
        {film.director || 'N/A'}
      </div>
    </td>
    <td className="px-6 py-4 whitespace-nowrap">
      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
        {film.genre   || 'N/A'}
      </span>
    </td>
    <td className="px-6 py-4 whitespace-nowrap">
      <div className="text-sm text-gray-700">
        {film.releaseDate || 'N/A'}
      </div>
    </td>
    <td className="px-6 py-4">
      <div className="text-sm text-gray-700 break-words" title={film.plot}>
        {film.plot || 'N/A'}
      </div>
    </td>
     <td className="px-6 py-4 whitespace-nowrap">
      <div className="flex items-center space-x-3">
        <button
          className="text-blue-600 hover:text-blue-900 transition-colors p-2 rounded hover:bg-blue-50"
          title="Edit film"
          onClick={() => setIsEditModalOpen(true)}
        >
          <FiEdit size={16} />
        </button>

        <button
          className="text-red-600 hover:text-red-900 transition-colors p-2 rounded hover:bg-red-50"
          title="Delete film"
          onClick={() => handleDeleteFilm(film.id)}
        >
          <FiTrash2 size={16}/>
        </button>
      </div>
      {/* ✅ MODAL COMPONENT */}
      <EditFilmModal 
        film={film}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleEditFilm}
      />
    </td>
   </tr>
  )
}