
import "./Company.css";

function Infosys() {
  return (
    <div className="company-container">
      <a
        href="https://www.infosys.com/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <h1>
            Infosys <span className="current-tag">(current)</span>
        </h1>
      </a>

      <h4>Infosys is an IT Consulting Firm.</h4>

      {/* Redacted Document */}
      <div className="redacted-document">

        {/* Header */}
        <div className="redacted-header">
          <span>CONFIDENTIAL DOCUMENT</span>
          <span className="redacted-stamp">REDACTED</span>
        </div>

        <div className="redacted-divider"></div>

        {/* Redacted Content */}
        <div className="infyredacted">
          <span>████████████████████████████</span>
          <span>██████████ ███████████████████████</span>
          <span>█████████████████ ███████████</span>
          <span>████████████████████████████████</span>
          <span>████████ █████████████████████</span>
          <span>██████████████████████████████</span>
          <span>████████████████████████</span>
        </div>

        <div className="redacted-divider"></div>

        {/* Footer */}
        <div className="redacted-footer">
          <span>INTERNAL USE ONLY</span>
          <span>INFORMATION WITHHELD</span>
        </div>

      </div>

      <p>
        PS: I am bound by an NDA hence cannot disclose the client, type of work, tech stack etc. But it has been a fun ride till now 
        by being able to manage a team of my own to act on deliverables as well as paralelly work on multiple POCs to automate 
        manual tasks. All I can say is working with TeraBytes of data, daily reports, and a chance to integrate Agentic AI.
      </p>
    </div>
  );
}

export default Infosys;
