import express from 'express'
const router = express.Router();
import { validator } from '../../helper/common/validator.js';
import { userRegister , userLogin , getUserDetails , changePassword , editProfile} from './controller.js';

import authMiddleware from '../../helper/common/authMiddleware.js';
import {upload} from '../../helper/common/multerConfig.js';

router.post("/userRegisterd" ,validator("registerValidation") , userRegister);
router.post("/userLogin",userLogin);

router.get("/getUserDetails", authMiddleware, getUserDetails);

router.patch("/changePassword", authMiddleware, changePassword);


router.put("/editProfile", authMiddleware, upload.single("profileImage"), editProfile);



export default router;