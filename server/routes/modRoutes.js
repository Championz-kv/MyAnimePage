import express from "express"
import {
  login,
  logout,
  session,
  getAllAnime,
  searchAnime,
  getAnimeById,
  getNextId,
  uploadMiddleware,
  uploadImage,
  resolveImagePath,
  createAnime,
  updateAnime,
  deleteAnime,
} from "../controllers/modController.js"
import { requireModAuth } from "../middleware/modAuth.js"

const router = express.Router()

// ---- auth (no guard on these three) ----
router.post("/login", login)
router.post("/logout", logout)
router.get("/session", session)

// ---- everything below requires an active mod session ----
router.use(requireModAuth)

router.get("/anime", getAllAnime)
router.get("/anime/search", searchAnime)
router.get("/anime/next-id", getNextId)
router.get("/anime/resolve-image-path", resolveImagePath)
router.get("/anime/:id", getAnimeById)

router.post("/upload-image", uploadMiddleware, uploadImage)

router.post("/anime", createAnime)
router.put("/anime/:id", updateAnime)
router.delete("/anime/:id", deleteAnime)

export default router
