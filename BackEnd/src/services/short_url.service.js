import { generateNanoid } from "../utils/helper.js";
import urlSchema from "../models/shorturl.model.js";
import { saveShortUrl } from "../dao/short_url.js";

export const createShortUrlWithoutUserService = async (url) => {
    const shortUrl = generateNanoid(7);
    if(!shortUrl) throw new Error("Short URL not generated")
    await saveShortUrl(url, shortUrl);
    return shortUrl;
}

export const createShortUrlWithUserService = async (url, userId) => {
    const shortUrl = generateNanoid(7);
    await saveShortUrl(url, shortUrl, userId);
    return shortUrl;
}