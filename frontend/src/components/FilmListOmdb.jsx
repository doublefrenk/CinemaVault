/* eslint-disable no-unused-vars */
import { useState } from 'react';
import ReactPaginate from 'react-paginate';
import FilmOmdb from './FilmOmdb';

export default function FilmListOmdb({filmsOmdb, onAddOmbdFilm}){
  const [currentPage, setCurrentPage] = useState(0);
  const filmsPerPage = 5;

  const offset = currentPage * filmsPerPage;
  const paginatedFilms = filmsOmdb.slice(offset, offset + filmsPerPage);
  const totalPages = Math.ceil(filmsOmdb.length / filmsPerPage);

  const handlePageChange = (e) => {
    setCurrentPage(e.selected);
  }
     return( <div className="w-full max-w-6xl mx-auto px-4">
      <div className="overflow-x-auto shadow-sm border border-gray-200 rounded-lg mb-6">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Poster
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Title
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Year
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
          {paginatedFilms.map(filmsOmdb =>
          <FilmOmdb key={filmsOmdb.imdbID} filmsOmdb={filmsOmdb} onAddOmbdFilm={onAddOmbdFilm}/>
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

