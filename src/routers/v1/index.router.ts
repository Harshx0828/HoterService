import express from 'express';
import pingRouter from './ping.router';
import { hotelrouter } from './hotelrouter';
const v1Router = express.Router();
v1Router.use('/hotel',hotelrouter);
v1Router.use('/ping',  pingRouter);

export default v1Router;