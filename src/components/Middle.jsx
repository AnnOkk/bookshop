import {initBooks} from "../features/catalog/catalogSeed.js";

const Middle = () => {
    return (
        <div className="flex-1 bg-gray-100 py-4 px-8">
            <div className="grid grid-cols-5 gap-10 ">
                {initBooks.map((book) => (
                    <div
                        key={book.isbn}
                        className="w-full rounded border-2 border-b-black h-70 flex flex-col items-center justify-center  text-2xl ">
                        <p className="text-[24px] ">{book.author}</p>
                        <p className=" text-xl  mt-2 truncate">{book.title}</p>
                        <p className="text-[18px] text-gray-600 mt-2">${book.price.toFixed(2)}</p>
                    </div>
                ))}





            </div>


        </div>
    )
}

export default Middle;