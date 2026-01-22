import {useDispatch} from "react-redux";
import {toggleBookAvailability} from "../../features/catalog/thunks/toggleBookAvailability.js";
import {useState} from "react";
import BookItemEdit from "./BookItemEdit.jsx";

function BookItem({book}) {
    const dispatch = useDispatch();
    const [isEditing, setIsEditing] = useState(false);

    function handleToggleSale() {
        dispatch(toggleBookAvailability(book.isbn));
    }

    if (isEditing) {
        return (
            <BookItemEdit book={book} stopShowCompnent={() => setIsEditing(false)}/>
        )
    }
    return (
        <div className="book-card flex flex-col p-4 bg-white rounded-lg shadow hover:shadow-md transition">
            <div className="flex-1 space-y-3">
                <p className="font-semibold text-lg truncate">{book.title}</p>
                <p className="text-gray-600 text-sm truncate">{book.author}</p>
                <p className="text-gray-700 text-sm mt-2">ISBN: {book.isbn}</p>
            </div>

            <p className="font-bold mt-2">${book.price}</p>

            <div className="flex flex-col gap-2 mt-4">
                <button
                    className="btn btn-primary"
                    onClick={handleToggleSale}
                >
                    {book.flagOutOfStock ? "Return to sale" : "Take off sale"}
                </button>
                <button
                    className="btn btn-secondary"
                    onClick={() => setIsEditing(true)}
                >
                    Edit
                </button>
            </div>
        </div>
    );
}

export default BookItem;