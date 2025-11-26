import express from "express";
import { createUrl, deleteUrl, getAllUrl, getUrl } from "../Controllers/shortUrl";


const router = express.Router();

router.post("/", createUrl);
router.get("/shortUrl", getAllUrl);
router.get("/shortUrl/:id", getUrl);
router.delete("/shortUrl/:id", deleteUrl);

export default router;