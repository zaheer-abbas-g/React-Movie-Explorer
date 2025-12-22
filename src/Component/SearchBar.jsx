import React, { useState } from "react";
import SearchButton from "./SearchButton";

const SearchBar = ({ onSearch }) => {
    const [query, setQuery] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query);
        }
    };

    const handleChange = (e) => {
        setQuery(e.target.value);
    };
    
    return (
        <>
            {/* Menu Links */}
            <div className="hidden md:flex space-x-6 items-center">
                <form onSubmit={handleSubmit} className="flex space-x-2">
                    <input
                        type="text"
                        name="search"
                        value={query}
                        onChange={handleChange}
                        placeholder="Search movie"
                        className="w-full md:w-80 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
                    />
                    <SearchButton 
                        label="Search" 
                        type="submit"
                    />
                </form>
            </div>
        </>
    );
}

export default SearchBar;