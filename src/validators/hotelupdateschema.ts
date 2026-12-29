import { z } from "zod";

export const hotelupdateSchema = z.object({
    name : z.string().min(1).optional(),
    address : z.string().min(1).optional(),
    location : z.string().min(1).optional(),
    rating : z.number().optional(),
    ratingCount : z.number().optional(),
    
}).strict();