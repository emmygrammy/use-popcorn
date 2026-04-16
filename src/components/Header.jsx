
 export default function HeaderList(){
    return (
        <div className="nav-bar">
            <Logo/>
            <Search/>
            <NumResults/>
        </div>
    )
}

// Logo component
function Logo (){
    return(
        <div className="logo">
            <span role="img"> 🍿 </span>
            <h1>Usepopcorn</h1>
        </div>
    )
}

// Search component
function Search (){
    return(
        <div >
            <input 
            className="search" 
            type="text" 
            placeholder="Search for a movie..." />
        </div>

    )
}

// NumResults component
function NumResults (){
    return(
        <div className="num-results">
            <p> Found 3 results</p>
        </div>
    )
}







