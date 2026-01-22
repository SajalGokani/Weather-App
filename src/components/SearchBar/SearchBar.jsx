//searchBar component, creates the input box and looks for event changes
function SearchBar ({searchTerm, setSearchTerm}){
    return (
    <input className= "search-input" type="text" placeholder="City Name" 
    value={searchTerm} onChange={(e)=> setSearchTerm(e.target.value)}/>
    );
}
//export the component to use in App.jsx
export default SearchBar; 