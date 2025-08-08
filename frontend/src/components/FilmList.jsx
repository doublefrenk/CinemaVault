/* eslint-disable no-unused-vars */
import { useContext, useState } from 'react';
import ReactPaginate from 'react-paginate';
import { FilmContext } from '../context/FilmContext';
import Film from './Film';

export default function FilmList(){
  const {filmState} = useContext(FilmContext);
  const [currentPage, setCurrentPage] = useState(0);
  const filmsPerPage = 5;

  const offset = currentPage * filmsPerPage;
  const paginatedFilms = filmState.films.slice(offset, offset + filmsPerPage);
  const totalPages = Math.ceil(filmState.films.length / filmsPerPage);

  const handlePageChange = (e) => {
    setCurrentPage(e.selected);
  }
     return( <div className="w-full max-w-6xl mx-auto px-4">
      <div className="overflow-x-auto shadow-sm border border-gray-200 rounded-lg mb-6">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Title
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Director
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Genre
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Release
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Description
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
          {paginatedFilms.map(film =>
          <Film key={film.id}
                film={film}/>
           )}
        </tbody>
        </table>
        
      </div>
        

        <ReactPaginate
        previousLabel={'←'}
        nextLabel={'→'}
        pageCount={totalPages}
        onPageChange={handlePageChange}
        forcePage={currentPage}
        containerClassName="flex justify-center mt-6 space-x-2"
        pageClassName=""
        pageLinkClassName="px-3 py-1 border rounded hover:bg-gray-200"
        previousLinkClassName="px-3 py-1 border rounded hover:bg-gray-200"
        nextLinkClassName="px-3 py-1 border rounded hover:bg-gray-200"
        activeLinkClassName="bg-blue-500 text-white"
        disabledLinkClassName="opacity-50 cursor-not-allowed"
      />
      </div>
    );
}

