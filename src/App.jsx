import './App.css'
import CatalogScreen from "./ui/catalog/CatalogScreen.jsx";
import Animation from "./ui/catalog/Animation.jsx";


function App() {


    return (
        <>
            <div className="flex items-center justify-center gap-4 mt-6 mb-4">
                <h1 className="font-quint text-5xl text-amber-700 text-center drop-shadow-md">BOOKSHOP</h1>
                <Animation/>
            </div>
            <div>
                <CatalogScreen/>
            </div>
        </>
    )
}

export default App
