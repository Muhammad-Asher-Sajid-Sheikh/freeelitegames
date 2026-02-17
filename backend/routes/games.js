import express from 'express';
const router = express.Router();
import {getGameById} from '../database/dbservice';


router.get('freeelitegames/get/:id', async (res, req) =>{
    const gameId = req.params;
    
    const game = await getGameById(gameId);
    res.statusCode(200).json(game);
});

router.post('freeelitegames/post/', async (res, req) => {
    
})