import React from 'react'

 function FooterBar() {
        return (
           <footer className="bg-gradient-to-b from-blue-700 to-gray-900 py-6 mt-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
                </div>
                <div className="mt-6 text-center text-gray-400 text-sm">
                &copy; {new Date().getFullYear()} MovieExplorer. All rights reserved.
                </div>
            </div>
                </footer>
        )
}
export default FooterBar;