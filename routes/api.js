import express from "express"
import * as authController from "../controller/authController.js"
import * as publicController from "../controller/publicController.js"
import * as LinkController from "../controller/LinkController.js"
import { protect } from "../middleware/authMiddleware.js"

const api = express.Router()

//http://localhost:3000/api/register
//untuk menjalankan function register di authController
//install extencion mongodb untuk melihat isi database yang telah dibuat
api.post("/register", authController.register)

//http://localhost:3000/api/login
//untuk mengecek di postman untuk melihat bila function login di authController sudah benar
api.post("/login", authController.login)

api.get('/me', protect,publicController.privateProfile)

api.get("/link", protect, LinkController.ListLink)
api.get("/link/:id", protect, LinkController.ListLinkId)
api.post("/link", protect, LinkController.createLink)
api.put("/link/:id", protect, LinkController.UpdateLink)
api.delete("/link/:id", protect, LinkController.DeleteLink)

export default api