import { useState } from "react";
import "./App.css";

import Card from "./components/Card";
import Tabs from "./components/Tabs";
import Modal from "./components/Modal";

import OverviewTab from "./tabs/OverviewTab";
import DocumentsTab from "./tabs/DocumentsTab";
import AttendanceTab from "./tabs/AttendanceTab";

import employee from "./data/mockEmployee";

export default function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [previewDoc, setPreviewDoc] = useState(null);

  const tabs = [
    { key: "overview", label: "Overview" },
    { key: "documents", label: "Documents" },
    { key: "attendance", label: "Attendance" },
  ];

  return (
    <div className="page">
      <Card className="profile-header">
        <div className="avatar">{employee.avatarInitials}</div>
        <div>
          <h2>{employee.name}</h2>
          <p className="muted">{employee.role} • {employee.department}</p>
          <p className="muted small">ID: {employee.id}</p>
        </div>
      </Card>

      <Card>
        <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />
        <div className="tab-content">
          {activeTab === "overview" && <OverviewTab data={employee} />}
          {activeTab === "documents" && (
            <DocumentsTab docs={employee.documents} onPreview={setPreviewDoc} />
          )}
          {activeTab === "attendance" && <AttendanceTab attendance={employee.attendance} />}
        </div>
      </Card>

      <Modal
        open={!!previewDoc}
        onClose={() => setPreviewDoc(null)}
        title={previewDoc?.name || ""}
      >
        {previewDoc && (
          <div className="doc-preview">
            <div className="doc-preview-box">{previewDoc.type} preview</div>
            <p className="muted small">
              {previewDoc.size} • Uploaded {previewDoc.uploaded}
            </p>
          </div>
        )}
      </Modal>
    </div>  
  );
}