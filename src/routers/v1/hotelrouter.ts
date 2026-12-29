import { Router } from "express";
import { validateRequestBody } from "../../validators";
import { hotelSchema } from "../../validators/hotel.schema";
import { createHotelHandler, deletehotelhandler, getallhotelhandler, gethotelhandler, updatehotelhandler } from "../../controllers/hotel.controller";
import { hotelupdateSchema } from "../../validators/hotelupdateschema";
 export const hotelrouter=Router();
hotelrouter.post('/',validateRequestBody(hotelSchema),createHotelHandler);
hotelrouter.get('/:id',gethotelhandler)
hotelrouter.get('/',getallhotelhandler);
hotelrouter.put('/:id',validateRequestBody(hotelupdateSchema),updatehotelhandler);
hotelrouter.delete("/:id", deletehotelhandler);
