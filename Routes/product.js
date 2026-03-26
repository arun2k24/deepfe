import router from "./menu";

const router = Router()

router.post("/product-create", productCreate);
router.get("/product-getall", productGetAll);
router.get("/product-id:id", productupdateId);




export default router