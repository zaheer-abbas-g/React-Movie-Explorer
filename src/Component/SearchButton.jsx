const SearchButton = (props)=> {

    const {label,clickHandler} = props;
    return (

        <>
            <div className="hidden md:flex">
                <button onClick={clickHandler} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
                    {label}
                </button>
            </div>
         </>
    );

}
export default SearchButton;