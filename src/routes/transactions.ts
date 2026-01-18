import { Router } from "express";
import { transactionController } from "../controllers/transaction.controller";

const router = Router();

router.get('/', transactionController.index);
router.post('/transactions', transactionController.create);

export default router;