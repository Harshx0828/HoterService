

import logger from "../config/logger.config";
import Hotel from "../db/models/hotel";
import { hoteldo } from "../dto/hoteldto";
import { NotFoundError } from "../utils/errors/app.error";

export async function hostelcreate(hoteldata:hoteldo){
const response =await Hotel.create({
        name: hoteldata.name,
        address: hoteldata.address,
        location: hoteldata.location,
        rating: hoteldata.rating,
        ratingCount: hoteldata.ratingCount,
})
return response;
}
export async function gethotel(id:number){
    const hotel = await Hotel.findByPk(id);
    if(!hotel){
        throw new Error('hotel not found');
    }
    if(hotel.deletedAt==null){
    return hotel}
    else throw Error("hotel not found");
}
export async function getallhotel(){
const allhotel=await Hotel.findAll({
    where:{
        deletedAt:null
    }}
);
if(allhotel.length==0){
    throw new Error('not a single hotel added');}
return allhotel;
}
export async function updatehotelinfo(data:any,id:number){
    const updateddetail=await Hotel.update(
      data,{
        where:{id:id }
      }
    );
    return updateddetail;
}
export async function deletehotelinfo(id:number){
const hotel=await Hotel.findByPk(id);
   if(!hotel) {
        logger.error(`Hotel not found: ${id}`);
        throw new NotFoundError(`Hotel with id ${id} not found`);
    }
    hotel.deletedAt=new Date();
    await hotel.save();
    return true;

}