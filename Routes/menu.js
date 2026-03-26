import { Router } from "express";
import { menuCreate, menuGetAll, menuupdateId } from "../Function/menuFunction";

const router= Router();

router.post("/menu-create", menuCreate);
router.get("/menu-getall", menuGetAll);
router.get("/menu-update:id", menuupdateId);


export default router