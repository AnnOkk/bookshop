import {useDispatch} from "react-redux";
import { toggleFlagThunk} from "../../features/catalog/thunks/toggleFlag.js";
import {useState} from "react";
import {changePriceByIsbn} from "../../features/catalog/thunks/changePriceByIsbn.js";

const BookItem = ({book}) => {

    const dispatch = useDispatch();
    const [newPrice,setNewPrice] = useState('');

const handleToggleFlag = () => {
    dispatch(toggleFlagThunk(book.isbn));
}
const handleChangePrice = () => {
        if (!newPrice.trim()) return;
        dispatch(changePriceByIsbn({isbn: book.isbn, price: Number(newPrice)}));
        setNewPrice('');
}
    return (
        <div>
            {book.title} - {book.author} - ${book.price} - {book.isbn}

            <label> Out of stock
            <input
            type="checkbox"
            checked={book.flagOutOfStock}
            onChange={handleToggleFlag}/>
            </label>

            <label>Change price</label>
            <input value={newPrice} onChange={(e)=> setNewPrice(e.target.value)} ></input>
            <button
                onClick={handleChangePrice}
            >Change price</button>

        </div>
    )
}

export default BookItem;