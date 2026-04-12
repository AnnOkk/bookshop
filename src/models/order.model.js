import mongoose from 'mongoose';


// const orderItemSchema = new mongoose.Schema({
//     isbn: {
//         type: String,
//         required: true
//     },
//     title: String,
//     price: Number,
//     quantity: {
//         type: Number,
//         required: true,
//         min: 1
//     }
// }, { _id: false });


const orderItemSchema = new mongoose.Schema({
    book: { //in service must be populate()
        type: mongoose.Schema.Types.ObjectId,  //!!!в этом поле хранится ссылка на книгу из коллекции Book”
        ref: 'Book' //!!!ссылка //TODO nujna li mne zdes model? ili chvatit tolko schemy?
    },

    isbn: String,
    title: String,
    price: Number,

    quantity: {
        type: Number,
        required: true,
        min: 1
    }
}, {_id: false});

const orderSchema = new mongoose.Schema({
    buyer: {
        type: String,
        name: String,
        contact: String,
        required: true,

    },

    items: {
        type: [orderItemSchema],
        required: true
    },

    totalPrice: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        enum: ['NEW', 'PAID', 'SHIPPED', 'DELIVERED'],
        default: 'NEW'
    },

    createdAt: {
        type: Date,
        default: Date.now
    },
    saleLevel: {
        type: String,
        enum: ['VIP', 'PREMIUM', 'REGULAR'],
        default: 'REGULAR' //???
    }

}, {
    toJSON: {
        transform: (doc, ret) => {
            ret.id = doc._id;
            delete ret._id;
        }
    }
})

export default mongoose.model('Order', orderSchema, 'orders');