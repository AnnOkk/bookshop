import {useState} from "react";


const Header = () => {
    const [book, setBook] = useState('');

    const handleBook = e => {
        e.preventDefault();
        console.log("Searching for:", book)
        setBook(book);
    }


    return (
        <div className="bg-gray-800 text-white p-4 ">
            <div className="flex items-center justify-between">

                <form className="flex items-center gap-2" onSubmit={handleBook}>
                    <input
                        type={"text"}
                        value={book}
                        onChange={e => setBook(e.target.value)}
                        className="border p-2 rounded text-white"
                    />
                    <button className={'bg-blue-500 px-5 py-2 rounded text-xl'} type="submit">Find book</button>


                </form>
                <div className="flex items-center justify-between gap-2">
                    <button className="w-14 h-14 rounded overflow-hidden border border-white">
                        <img
                            src="/empty.png"
                            alt="Cart"
                            className="w-full h-full object-cover "
                        />
                    </button>

                    <button className="rounded w-14 h-14 bg-white text-black">Favorite</button>
                    <button className="rounded w-14 h-14 bg-white text-black">Log in</button>
                </div>
            </div>
        </div>
    )
}

export default Header;