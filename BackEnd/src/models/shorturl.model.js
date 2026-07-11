import mongoose from 'mongoose';

const shortUrlSchema = new mongoose.Schema({
    full_url: {
        type: String,
        required: true
    },
    short_url: {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    clicks: {
        type: Number,
        required: true,
        default: 0
    },
    users: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        //required: true
    }
});

const shortUrl = mongoose.model('shortUrl', shortUrlSchema);
export default shortUrl;