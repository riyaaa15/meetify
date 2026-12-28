import { Router } from "express";
import { signup, login, addToHistory, getUserHistory } from "../controllers/user.controller.js";

const router = Router();

router.post('/register', signup);
router.post('/login', login);
router.post('/add_to_activity', addToHistory);
router.get('/get_all_activity', getUserHistory);

export default router;