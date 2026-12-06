const express=require("express")
const authMiddleware=require("../middlewares/auth.middleware")
const interviewController=require("../controllers/interview.controller")
const upload=require("../middlewares/file.middleware")


const interviewRouter=express.Router()

interviewRouter.post("/",authMiddleware.authUser,upload.single("resume"),interviewController.generateInterviewReportController)
interviewRouter.get("/",authMiddleware.authUser,interviewController.getInterviewReport)
interviewRouter.patch("/:id",authMiddleware.authUser,interviewController.changeReportName)
interviewRouter.post("/api-key", authMiddleware.authUser,interviewController.saveApiKeyController);

module.exports=interviewRouter