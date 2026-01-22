import {useState} from 'react';
import {useDispatch} from "react-redux";
import {addBookToCatalog} from "../../features/catalog/catalogThunks.js";


function AddBookScreen() {
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [isbn, setIsbn] = useState("");
    const [price, setPrice] = useState('');
    const dispatch = useDispatch();
    const [showForm, setShowForm] = useState(false);
    function handleSave(){
        dispatch(addBookToCatalog({title, author, price, isbn}));
        setTitle('');
        setAuthor('');
        setIsbn('');
        setPrice('');
        setShowForm(false);
    };
    function handleCancel(){
        setTitle('');
        setAuthor('');
        setIsbn('');
        setPrice('');
        setShowForm(false);
    };
    if (!showForm) {
       return (
           <div >
               <button
                   className="btn btn-primary"
                   onClick={() => setShowForm(true)}>Add Book</button>
           </div>
       )
    }
    return (
        <div className='border border-amber-900 rounded-lg space-y-3 p-4'>
            <h2 className="font-bold ">Add book</h2>
            <div className="px-2">
                <label className='font-bold'>Title:</label>
                <input className='input' value={title} onChange={(e) => setTitle(e.target.value )} />
            </div>
            <div className="px-2">
                <label className='font-bold'>Author:</label>
                <input className='input' value={author} onChange={(e) => setAuthor(e.target.value )} />
            </div>
            <div className="px-2">
                <label className='font-bold'>ISBN:</label>
                <input className='input' value={isbn} onChange={(e) => setIsbn(e.target.value )} />
            </div>
            <div className="px-2">
                <label className='font-bold'>Price:</label>
                <input className='input' value={price} onChange={(e) => setPrice(e.target.value )} />
            </div>
            <div className= 'flex gap-3 mt-2 justify-center'>
            <button className="btn btn-primary" onClick={handleSave}>Save Book</button>
            <button  className='btn btn-primary' onClick={handleCancel}>Cancel</button>
            </div>
        </div>
    );
}

export default AddBookScreen;