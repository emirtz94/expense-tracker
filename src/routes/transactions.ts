import { Router } from "express";
import { transactionController } from "../controllers/transaction.controller";

const router = Router();

router.get('/', transactionController.index);

export default router;