import { Router } from "express";
import { categoryController } from "../controllers/category.controller";

const router = Router();

router.get('/', categoryController.index);
router.post('/', categoryController.create);
router.post('/:id/delete', categoryController.delete);

export default router;