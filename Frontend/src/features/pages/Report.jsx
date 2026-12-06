import { useEffect, useState } from "react";
import ReportNavbar from "../components/ReportNavbar";
import ReportSidebar from "../components/ReportSidebar";
import ReportContent from "../components/ReportContent";
import { Navigate, useLocation } from "react-router-dom";
import API from "../../services/Axios"



const Report = () => {
  const [activeTab, setActiveTab] = useState("technical");
  const [reports, setReports] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);
  useEffect(() => {
    async function fetchReports() {
        try {
            const res =await API.get("/api/interview/")
            setReports(res.data.reports);

            if (res.data.reports.length > 0) {
                setSelectedReport(res.data.reports[0]);
            }
        } catch (err) {
            console.log(err);
        }
    }

    fetchReports();
}, []);

  return (
    <div className="flex h-screen bg-gray-950 text-white">

      <ReportSidebar
        reports={reports}
        setReports={setReports}
        selectedReport={selectedReport}
        setSelectedReport={setSelectedReport}
      />

      <div className="flex-1 flex flex-col">

        <ReportNavbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        <ReportContent
          report={selectedReport}
          activeTab={activeTab}
        />

      </div>

    </div>
  );
};

export default Report;