import db from './db.js'
import crypto from 'crypto';

export async function getAllGameTitles(){
    const query = 'select name from allgames';

    try{
        const [rows] = await db.query(query);
        return rows;
    }catch(error){
        console.error('Error fetching all games: ', error);
        throw error;
    }
}

export async function getAllGames(){
    const query = 'select * from allgames';

    try{
        const [rows] = await db.query(query);
        return rows;
    }catch(error){
        console.error('Error fetching all games: ', error);
        throw error;
    }
}

export async function getGamesbyLimit(limit = 100, page = 1){
    const query = 'select * from allgames limit ? offset ?';

    try{
        const [rows] = await db.query(query, [limit, page]);
        return rows;
    }catch(error){
        console.error('Error fetching all games: ', error);
        throw error;
    }
}

export async function getGameById(id){
    if (id.length == 0 || id == null || id == undefined){
        throw new Error('Id is either null or blank or undefined');
    }

    const query = `select * from allgames where id = ?`;

    try{
        const [rows] = await db.query(query, [id]);
        console.log('Retrieved data: ', rows);
        return rows[0];

    }catch(err){
        console.error('Error fetching data:', err);
        throw err;
    }
}

export async function postOneGame(gameDetails){
    const {name, details, controls, iframeURL} = gameDetails;
    const query = 'insert into allgames (id, name, details, controls, URL) values (?, ?, ?, ?, ?)';
    const id = crypto.randomUUID();

    try{
        const [result] = await db.execute(query, [id, name, details, controls, iframeURL]);
        return result.insertId;
    }catch(error){
        console.error('An error occured: ', error);
        throw error;
    }
}

export async function updateGame(id, details){
    
}

export async function deleteGame(id){
    if (id.length == 0 || id == null || id == undefined){
        throw new Error('Id is either null or blank or undefined');
    }

    const query = 'delete from allgames where id = ?';

    try{
        const [result] = await db.query(query, [id]);
        return result.insertId;
    }catch(error){
        console.error('Error while deletion: ', error);
        throw error;
    }
}