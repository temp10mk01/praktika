import express from "express";
import { getAllItems, findItem, updateItem, deleteItem, createItem } from "../controllers/itemControllers.js";

const router = express.Router();

router.get("/", getAllItems)
router.get("/:id", findItem)
router.put("/:id", updateItem)
router.delete("/:id", deleteItem)
router.post("/", createItem);

export default router;