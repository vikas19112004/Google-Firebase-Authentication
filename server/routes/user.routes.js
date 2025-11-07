import { Router } from "express";
import { getUserProfile, isAuthanticated, loginOrRegister } from "../controllers/user.controller.js";
import { getUserAuth } from "../middlewares/userAuth.js";


const router = Router();

router.post("/login-or-register", loginOrRegister);
// router.post("/logout", logout);

router.get("/is-authorized", getUserAuth, isAuthanticated);
router.get("/get-user-profile", getUserAuth, getUserProfile);

export default router;
