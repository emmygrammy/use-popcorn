

function Header() {
  return (
    <div className="nav-bar">
        <div className="logo">
            <span role="img"> 🍿 </span>
            <h1>Usepopcorn</h1>
        </div>

        <div >
            <input 
            className="search" 
            type="text" 
            placeholder="Search for a movie..." />
        </div>

        <div className="num-results">
            <p> Found 3 results</p>
        </div>
      
    </div>
  );
}

export default Header;