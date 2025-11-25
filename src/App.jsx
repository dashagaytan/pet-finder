import { useState } from 'react'
import './App.css'
import ListData from './components/ListData.jsx';

function App() {
  const [search, setSearch] = useState('');

  return (
    <>
    <div>
      <h2 className='text-primary text-center fw-bold mb-4'>Pet Finder </h2>
      <h4 className='text-center mb-3'>Try searching for a bird 🦜, lion 🦁, panda 🐼 or elephant 🐘</h4>
      <div className='d-flex justify-content-center mb-4'>
        <input type='text' 
        placeholder='Search animal here...'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className='form-control'
        style={{ width: "300px" }}/>
      </div>

    </div>
    <div className='table-responsive'>
      <table className='table table-primary table-striped align-middle'>
        <thead className='table-primary'>
          <tr>
            <th className='text-start'>Image</th>
            <th className='text-start'>Name</th>
            <th className='text-end'>Specialty</th>
          </tr>
        </thead>
        <tbody>
          <ListData value={search} />
        </tbody>
      </table>
    </div>

    </>
  )
}

export default App
