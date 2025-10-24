import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectingdatabase from './Database/dbConfig.js';
import HotelRouter from './Router/HotelRouter.js';

dotenv.config();
const app= express();


app.use(cors());
app.use(express.json());
connectingdatabase();

const port = process.env.PORT || 5000;

app.get('/', (req, res) => {
    res.send('Sri Tamilnadu Hotel Backend is running');
});

app.use('/api/sritamilnaduhotel',HotelRouter);

app.listen(port, () => {
    console.log(` Hotel tamilnadu Server is running on port`);
});