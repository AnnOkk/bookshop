import {useSelector} from "react-redux";

const Middle = () => {

    const bookFromStorage=useSelector(state => state.catalog.items);
    return (
        <div className=" relative flex-1 bg-gray-100 py-4 px-8">
            <div className="grid grid-cols-5 gap-10 ">
                {bookFromStorage.map((book) => (
                    <div
                        key={book.isbn}
                        className="card">
                        <p className="text-[24px] ">{book.author}</p>
                        <p className=" text-xl  mt-2 truncate">{book.title}</p>
                        <p className="text-[18px] text-gray-600 mt-2">${book.price.toFixed(2)}</p>

                        <div
                            className="
        card-overlay
      "
                        >
                            {book.description}
                        </div>

                    </div>
                ))}


            </div>


        </div>
    )
}

export default Middle;