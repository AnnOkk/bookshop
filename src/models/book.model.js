import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
//     title: string
//     author: string
//     isbn: string — уникальный идентификатор
// price: number
// flagOutOfStock: boolean — снята с продажи / недоступна
        id: {
            type: String, //!?
            required: true
        },
        title: {
            type: String,
            required: true
        },
        author: {
            type: String,
            required: true
        },
        isbn: {
            type: String,
            required: true,
            unique: true //?
        },
        price: {
            type: Number,
            required: true
        },
        flagOutOfStock: {
            type: Boolean,
            default: false
        }
    },
    {
        toJSON:
            {
                transform: (doc, ret) => {
                    ret.id = doc._id;
                    delete ret._id;    //!?
                }
            }
    })

export default mongoose.model('Book', bookSchema, 'books');