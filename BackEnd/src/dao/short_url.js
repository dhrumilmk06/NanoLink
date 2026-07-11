import urlSchema from "../models/shorturl.model.js";

export const saveShortUrl = async (longurl, shortUrl, userId) => {
    try{

        const newUrl = new urlSchema({
            full_url: longurl,
            short_url: shortUrl,
        });
        if (userId) {
            newUrl.user_id = userId;
        }
        await newUrl.save();
    } catch(err){
        if(err.code == 11000){
            throw new ConflictError("Short URL already exists")
        }
        throw new Error(err)
    }
}

export const getShortUrl = async (shortUrl) => {
    const url = await urlSchema.findOneAndUpdate({ short_url: shortUrl }, { $inc: { clicks: 1 } }, { new: true });
    return url;
}