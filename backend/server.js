import express from 'express';
const app = express();
import apiClient from './client/service';


apiClient.get('freeelitegames/:id')