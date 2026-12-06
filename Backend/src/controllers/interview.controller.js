const pdfParse = require("pdf-parse")
const userModel=require("../models/user.model")
const generateInterviewReport = require("../services/ai.service")
const interviewReportModel = require("../models/interviewReport.model")

async function generateInterviewReportController(req, res) {
    const resumeFile = req.file
    const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
    const { selfDescription, jobDescription } = req.body
    const user=userModel.findById(req.user.id)
    const apiKey=user.apiKey
    const interviewReportByAi = await generateInterviewReport({
        resume: resumeContent.text,
        selfDescription,
        jobDescription,
        apiKey
    })

    const interviewReport = interviewReportModel.create({
        user: req.user.id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription,
        ...interviewReportByAi
    })

    res.status(201).json({
        message: "interview report generated successfully",
        interviewReport
    })
}

async function getInterviewReport(req, res) {
    const reports = interviewReportModel.findByUser(req.user.id)
    res.status(200).json({
        reports
    })
}
async function changeReportName(req, res) {
  try {
    const report = interviewReportModel.rename(
      req.params.id,
      req.user.id,
      req.body.reportName
    );

    if (!report) {
      return res.status(404).json({
        message: "Report not found",
      });
    }

    res.status(200).json({
      message: "Report name changed successfully",
      report,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

const saveApiKeyController = async (req, res) => {
    try {
        const { apiKey } = req.body;

        if (!apiKey) {
            return res.status(400).json({
                message: "API Key is required",
            });
        }

        userModel.setApiKey(req.user.id, apiKey);

        res.json({
            message: "API Key saved successfully",
        });
    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};


module.exports = { generateInterviewReportController, getInterviewReport,changeReportName,saveApiKeyController }