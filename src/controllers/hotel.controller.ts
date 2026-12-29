import { Request,Response} from "express";
import { NextFunction } from "express";

import { getallhotelinfo, getdeletedinfo, gethotelinfo, getupdatedinfo, hotelservice } from "../service/hotelservice";
export async function createHotelHandler(req: Request, res: Response, next: NextFunction) {
  const hotelResponse= await hotelservice(req.body);
    res.status(200).json({
        message: "Hotel created successfully",
        data: hotelResponse,
        success: true,
    })
}
export async function gethotelhandler(req:Request,res:Response,next:NextFunction){
    const hotelinfo=await gethotelinfo(Number(req.params.id));//varibale 
     res.status(200).json({
        message: "Hotel created successfully",
        data: hotelinfo,
        success: true,
    })

}
export async function getallhotelhandler(
    req: Request,
    res: Response,
    next: NextFunction
) {
        const hotelallinfo = await getallhotelinfo(); 
         res.status(200).json({
            message: "Hotel info received successfully",
            data: hotelallinfo,
            success: true
        });
}
export async function updatehotelhandler(req:Request,res:Response,next:NextFunction){
const hotelupdatedinfo=await getupdatedinfo(req.body,Number(req.params.id));
  res.status(200).json({
            message: "Hotel info received successfully",
            data: hotelupdatedinfo,
            success: true
        });
}
export async function deletehotelhandler(req:Request,res:Response,next:NextFunction){
    const delethotelhandler=await getdeletedinfo(Number(req.params.id));
     res.status(200).json({
            message: "Hotel info received successfully",
            data:delethotelhandler,
            success: true
        });
}

