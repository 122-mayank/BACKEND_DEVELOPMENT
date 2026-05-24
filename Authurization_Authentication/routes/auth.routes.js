import {Router} from "express";
import * as authControllers from '../controllers/authControllers.js';

const router = Router();

router.get("/register",authControllers.getRegisterPage);
router.get("/login",authControllers.getLoginPage);
router.post("/login",authControllers.postLogin);

router.post('/register', authControllers.postRegister);

//we can define if same route is there is different http request
// router.route("/login").get(authControllers.getLoginPage).post(authControllers.postLogin);


export const authRouter = router;