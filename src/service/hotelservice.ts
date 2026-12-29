import { hoteldo } from "../dto/hoteldto";
import { deletehotelinfo, getallhotel, hostelcreate } from "../repository/hotel";
import { gethotel } from "../repository/hotel";
import { updatehotelinfo } from "../repository/hotel";
export async function hotelservice(hoteldata:hoteldo){
const respone=await hostelcreate(hoteldata);
return respone;
}
export async function gethotelinfo(id:number){
    const response= await gethotel(id);
    return response;
}
export async function getallhotelinfo(){
    const response =await getallhotel();
    return response;
}
export async function getupdatedinfo(data:any,id:number){
    const response =await updatehotelinfo(data,id);
    return response;
}
export async function getdeletedinfo(id:number){
    const response =await deletehotelinfo(id);
    return response;
}