/* eslint-disable no-unused-vars */
import { useForm } from 'react-hook-form';
import Modal from 'react-modal';
import Loading from './Loading';

// Set the app element for accessibility
Modal.setAppElement('#root');

export default function ShowFilmDetailModal({ filmDetail, isOpen, onClose, onSave, isLoading }) {
  const {handleSubmit, formState: { errors, isSubmitting } } = useForm({
    defaultValues: {
      title: filmDetail?.title || '',
      year: filmDetail?.year || '',
      poster: filmDetail?.poster || '',
      runtime: filmDetail?.runtime || '',
      imdbRating: filmDetail?.imdbRating || '',
      plot: filmDetail?.plot || '',
      released: filmDetail?.released || '',
      director: filmDetail?.director || '',
      actors: filmDetail?.actors || '',
      genre: filmDetail?.genre || ''
    }
  });

  const onSubmit = async (formData) => {
    console.log('Submitting film detail:', filmDetail);
    await onSave(filmDetail);
    onClose();
  };

  const handleClose = () => {
    onClose(); 
  };

  return (
    
    <Modal
      isOpen={isOpen}
      onRequestClose={handleClose}
      className="max-w-2xl mx-auto mt-10 bg-white rounded-lg shadow-xl p-6"
      overlayClassName="fixed inset-0 bg-black/30 backdrop-blur-lg flex items-center justify-center z-50"
    >
      {isLoading ? <Loading/> : 
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <div className="flex justify-center">
            <img src={filmDetail.poster} alt={`${filmDetail.title} poster`} className="w-48 h-64 object-cover rounded shadow-sm mb-4"/>
          </div>
          
          <div className="flex items-center">
            <label className="text-sm font-medium text-gray-700 font-bold min-w-[80px]">
              Title:
            </label>
            <div className="flex-1 text-center">
              {filmDetail.title}
            </div>
          </div>

          <div className="flex items-center">
            <label className="text-sm font-medium text-gray-700 font-bold min-w-[80px]">
              Year:
            </label>
            <div className="flex-1 text-center">
              {filmDetail.year}
            </div>
          </div>

          <div className="flex items-center">
            <label className="text-sm font-medium text-gray-700 font-bold min-w-[80px]">
              Runtime:
            </label>
            <div className="flex-1 text-center">
              {filmDetail.runtime}
            </div>
          </div>

          <div className="flex items-center">
            <label className="text-sm font-medium text-gray-700 font-bold min-w-[80px]">
              Rating:
            </label>
            <div className="flex-1 text-center">
              {filmDetail.imdbRating}
            </div>
          </div>

          <div className="flex items-center">
            <label className="text-sm font-medium text-gray-700 font-bold min-w-[80px]">
              Released:
            </label>
            <div className="flex-1 text-center">
              {filmDetail.released}
            </div>
          </div>
          <div className="flex items-center">
            <label className="text-sm font-medium text-gray-700 font-bold min-w-[80px]">
              Director:
            </label>
            <div className="flex-1 text-center">
              {filmDetail.director}
            </div>
          </div>
          <div className="flex items-center">
            <label className="text-sm font-medium text-gray-700 font-bold min-w-[80px]">
              Actors:
            </label>
            <div className="flex-1 text-center">
              {filmDetail.actors}
            </div>
          </div>
          <div className="flex items-center">
            <label className="text-sm font-medium text-gray-700 font-bold min-w-[80px]">
              Genre:
            </label>
            <div className="flex-1 text-center">
              {filmDetail.genre}
            </div>
          </div>
          <div className="flex items-start">
            <label className="text-sm font-medium text-gray-700 font-bold min-w-[80px] pt-2">
              Plot:
            </label>
            <div className="flex-1 text-center">
              <div className="w-full p-3 rounded-lg text-sm text-gray-800 text-left">
                {filmDetail.plot}
              </div>
            </div>
          </div>

          <div className="flex justify-center space-x-6 pt-4">
            <button 
              type="button" 
              onClick={onClose}
              className="px-4 py-2 text-gray-600 bg-gray-200 rounded hover:bg-gray-300"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
            >
              {isSubmitting ? 'Saving...' : 'Save to My Films'}
            </button>
          </div>
        </form>
      }
    </Modal>
  );
}