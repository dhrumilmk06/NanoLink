import express from "express";
import {nanoid} from 'nanoid';
import connectDB from "./src/config/mongo.config.js";
import dotenv from 'dotenv';
import urlSchema from "./src/models/shorturl.model.js";
import short_url from "./src/routes/short_url.route.js";
import { redirectFromShortUrl } from "./src/controllers/short_url.controller.js";
import { errorHandler } from "./src/utils/errorHandler.js";
dotenv.config("./.env");


const app = express();

//need for reqbody parsing
app.use(express.json());
app.use(express.urlencoded({extended: true}));

//POST - Create short url
app.use('/api/create',short_url);

//GET - Redirection
app.get('/:id',redirectFromShortUrl);

app.use(errorHandler)

app.listen(3000, () => {
    connectDB();
    console.log("server is running on http://localhost:3000")
})


