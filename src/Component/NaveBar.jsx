import React from "react";
import SearchBar from "./SearchBar";
import { Link } from "react-router-dom";

const NaveBar = ({ onSearch  }) => {
    return (
        <>
            <nav className="fixed top-0 left-0 w-full bg-gradient-to-b from-blue-700 to-gray-900 shadow-md z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <div className="flex-shrink-0 space-x-6">
                            <Link to="/home" className="text-white font-bold hover:text-gray-300 transition">
                                Movie Explorer
                            </Link>
                            <Link to="/home" className="text-white font-bold hover:text-gray-300 transition">
                                Home
                            </Link>
                        </div>

                        <SearchBar onSearch={onSearch} />

                        {/* Mobile Menu Button */}
                        <div className="md:hidden">
                            <button className="text-gray-700 hover:text-blue-600 focus:outline-none">
                                {/* Mobile Icon */}
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );
}

export default NaveBar;