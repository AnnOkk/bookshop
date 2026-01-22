import {useState} from "react";
import {useDispatch} from "react-redux";
import {updateBookInCatalog} from "../../features/catalog/thunks/updateBookInCatalog.js";

function BookItemEdit({book, stopShowCompnent}) {
    const dispatch = useDispatch();
    const [title, setTitle] = useState(book.title);
    const [author, setAuthor] = useState(book.author);
    const [isbn, setIsbn] = useState(book.isbn);
    const [price, setPrice] = useState(book.price);

    function handleSave() {
        dispatch(updateBookInCatalog({
            originalIsbn: book.isbn,
            title,
            author,
            price,
            isbn,
            flagOutOfStock: book.flagOutOfStock
        }));
        stopShowCompnent();
    }
    return (
        <div >
            <input className='input' value={title} onChange={(e) => setTitle(e.target.value)}/>
            <input className='input'  value={author} onChange={(e) => setAuthor(e.target.value)}/>
            <input className='input' value={isbn} onChange={(e) => setIsbn(e.target.value)}/>
            <input className='input' value={price} onChange={(e) => setPrice(e.target.value)}/>
            <div className="flex gap-4 mt-2">
            <button className='btn-action gap-4' onClick={handleSave}>Save</button>
            <button className='btn-action gap-4' onClick={stopShowCompnent}>Cancel</button>
            </div>
            </div>
    )
}

export default BookItemEdit;