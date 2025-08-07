import { useForm } from 'react-hook-form';

export default function FilmForm(){
  const {register, handleSubmit, formState: { errors, isSubmitting}, reset} = useForm();
  const onSubmit = async (data) => {
    console.log(JSON.stringify(data, null, 2));
    try {
      const response = await fetch('/create/film', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      })

      if(response.ok) {
        reset();
        alert('Film created successfully');
      }else {
        throw new Error('Failed to create film');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error adding film');
    }
  }
  return(
    
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-xl rounded-lg">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1"> Title </label>
          <input 
            {...register('title', {required: 'Title is required', maxLength:{value: 100, message: 'Title cannot exceed 100 characters'}})}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Director</label>
          <input
            {...register('director',{required: 'Director is required', maxLength:{value: 100, message: 'Director cannot exceed 100 characters'}})}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.director && (
            <p className="text-red-500 text-sm mt-1">{errors.director.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Genre</label>
          <select {...register('genre', {required: 'Genre is required'})}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focud:outline-none focus:ring-2 focus:ring-blue-500">            
            <option value="">Select Genre</option>
            <option value="ACTION">Action</option>
            <option value="COMEDY">Comedy</option>
            <option value="DRAMA">Drama</option>
            <option value="SCIENCE_FICTION">SciFi</option>
            <option value="HORROR">Horror</option>
          </select>
          {errors.genre && (
            <p className="text-red-500 text-sm mt-1">{errors.genre.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Release Date
          </label>
          <input
            type="date"
            {...register('releaseDate', {required: 'Release date is required'})}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.releaseDate && (
            <p className="text-red-500 text-sm mt-1">{errors.releaseDate.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Plot
          </label>
          <textarea
            {...register('plot', {maxLength:{value: 500, message: 'Plot cannot exceed 500 characters'}})}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.plot && (
            <p className="text-red-500 text-sm mt-1">{errors.plot.message}</p>
          )}
        </div>
        <button type='submit' disabled={isSubmitting} className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50">
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </button>
      </form>
    </div>
  )
}