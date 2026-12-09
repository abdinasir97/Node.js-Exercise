import express from 'express';
import { Protect,  } from '../middleware/Auth.js';
import { authorize } from '../middleware/Authirize.js';
const router = express.Router();
router.get('/dashboard', Protect, authorize('admin'), (req,res)=>{
    res.json({message:"well come to the DashBoard"})
})
 export default router;