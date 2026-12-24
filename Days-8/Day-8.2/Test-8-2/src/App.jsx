import './App.css'
import Debounced from './Debounced-Search/Debounced'
// import Sortable from './Sortable-Table/Sortable'
// import Pagination from './Pagination-Maths/pagination'

function App() {

  return (
    <div className='container'>
      {/* <Pagination /> */}
      {/* <Sortable/> */}
      <Debounced/>
    </div>
  )
}

export default App
