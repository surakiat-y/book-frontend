import './App.css';
import { useEffect, useState } from 'react';

function App(){
  const [book, setBook] = useState([]);

  useEffect(()=>{
    const fetchData = async() => {
    try{
      const response = await fetch('https://ubiquitous-halibut-wrp96jq957pf5pg7-5000.app.github.dev/books');

      if(!response.ok){
        throw new Error("HTTP Error! Status : ${response.status}");
      }
      const result = await response.json();
      setBook(result.books);

    } catch(err) {
      console.log(err.message);
    } finally {
      //setLoading(false);
    }

  };

  fetchData();
  },[]);

  return (
    <div className="App">
      <header className="App-header">
        <div className="top-bar">
          <div className="left-controls">
            <a href="#" className="home-link">Home</a>
            <div className="search-box">
              <input type="text" placeholder="Search books..." />
            </div>
          </div>
        </div>
        <h1 className="site-title">Welcome to my Bookshop</h1>
        <p className="subtitle">Find your next great read</p>
        <nav className="categories">
          <a href="#">Fiction</a>
          <a href="#">Non-fiction</a>
          <a href="#">Sci-fi</a>
          <a href="#">Romance</a>
        </nav>
      </header>
      <main className="books-container">
        <div className="books-grid">
          {book.map((b) => (
            <div key={b.id} className="book-card">
              <div className="book-image-wrapper">
                <img src={b.image_url} alt={b.title} className="book-image" />
                <div className="book-overlay" />
              </div>
              <div className="book-content">
                <h3 className="book-title">{b.title}</h3>
                <p className="book-author">by {b.author}</p>
                <p className="book-price">${b.price}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
      <footer className="App-footer">
        <p>&copy; {new Date().getFullYear()} My Bookshop. All rights reserved.</p>
        <p className="footer-note">Built with ❤️ using React and Vite</p>
      </footer>
    </div>
  );
}

export default App;