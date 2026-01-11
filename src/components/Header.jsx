import {useState} from "react";
import Burger from "./Burger.jsx";


const Header = () => {
    const [book, setBook] = useState('');

    const handleBook = e => {
        e.preventDefault();
        console.log("Searching for:", book)
        setBook(book);
    }


    return (
        <div
            className="text-white p-4
      bg-[url('/bookhaven1.png')] bg-center bg-contain
      bg-no-repeat h-20"
        >

            {/* 🔴 ОБЩИЙ FLEX-КОНТЕЙНЕР */}
            <div className="flex items-center justify-between">

                {/* 🟢 ЛЕВАЯ ЧАСТЬ */}
                <div className="flex items-center gap-3">
                    <Burger />

                    <form className="flex items-center gap-2" onSubmit={handleBook}>
                        <input
                            type="text"
                            value={book}
                            onChange={e => setBook(e.target.value)}
                            className="border-[2px] border-amber-900 p-2 rounded text-white"
                        />
                        <button
                            className="bg-blue-900 px-5 py-2 rounded text-xl"
                            type="submit"
                        >
                            Find book
                        </button>
                    </form>
                </div>

                {/* 🔵 ПРАВАЯ ЧАСТЬ */}
                <div className="flex items-center gap-2">
                    <button className="w-14 h-14 rounded overflow-hidden border-[2px] border-amber-900">
                        <img
                            src="/empty.png"
                            alt="Cart"
                            className="w-full h-full object-cover"
                        />
                    </button>

                    <button className="rounded w-14 h-14 bg-white text-black border-[2px] border-amber-900">
                        Favorite
                    </button>
                    <button className="rounded w-14 h-14 bg-white text-black border-[2px] border-amber-900">
                        Log in
                    </button>
                </div>

            </div>
        </div>
    )
}

export default Header;