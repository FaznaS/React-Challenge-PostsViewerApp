import { useEffect, useState } from 'react'
import './App.css'

import axios from 'axios'

import Card from './components/card'

function App() {
  const [posts, setPosts] = useState([]);
  const [index, setIndex] = useState(0);      // starting index for slicing posts
  const [limit, setLimit] = useState(10);     // ending index for slicing posts 
  const [page, setPage] = useState(1);        // current page number

  const [searchTerm, setSearchTerm] = useState('');
  const [filteredResults, setFilteredResults] = useState([]);

  const [loading, setLoading] = useState(true);

  function handlePrevious(limit) {
    if(page > 1){
      setPage(page - 1)
      if(limit > 10) {
        setIndex(index - 10)
        setLimit(limit - 10)
      }
    }
  }

  function handleNext(limit) {
    if(page < posts.length / 10){
      setPage(page + 1)
      setIndex(index + 10)
      setLimit(limit + 10)
    }
  }

  useEffect(() => {
    async function fetchPosts() {
      try {
        // Fetching data from the API
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts')
        setPosts(response.data || [])
        setFilteredResults(response.data || [])
        console.log(response.data)
      } catch (error) {
        console.error('Error fetching posts:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  // Search Functionality
  function handleSearch() {
    if(searchTerm === '') {
      setFilteredResults(posts)
    } else {
      const filteredData = posts.filter((post) => 
        post.title.toLowerCase().includes(searchTerm.toLowerCase())
      );

      setFilteredResults(filteredData);
      setIndex(0);
      setLimit(10);
      setPage(1);
    }
  }

  if (loading) {
    return (
      <div className="loading-container">
        <h2>Loading posts...</h2>
      </div>
    )
  }

  return (
    <>
      <div>
        <h1 className='header'>Posts Viewer</h1>

        {/* Search Bar */}
        <div className='search-container'>
          <input 
            type="text" 
            placeholder='Search posts by title...' 
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => { 
              if (e.key === 'Enter') {
                handleSearch()
              }
            }} />
          <button className='search-btn' onClick={handleSearch}>Search</button>
        </div>

        {/* Posts */}
        {filteredResults.length === 0 ? (
          <h2 className='no-results'>No results found</h2>
        ) : (
          <>
            {filteredResults.slice(index, limit).map((post) => (
              <Card key={post.id} title={post.title} body={post.body} />
            ))}

            {/* Button Container */}
            <div className='btn-container'>
              <button onClick={() => handlePrevious(limit)} disabled={index == 0} className='nav-btn'>Previous</button>
              <p>Page {page} of {Math.ceil(filteredResults.length/10)}</p>
              <button onClick={() => handleNext(limit)} disabled={limit >= filteredResults.length} className='nav-btn'>Next</button>
            </div>
          </>
        )}
      </div>
    </>
  )
}

export default App
