import { forwardRef } from "react";
import { CircleCheck, ShieldCheck, X } from "lucide-react";
import ExtLink from "./ExtLink.jsx";
import { gmailComposeUrl } from "../lib/format.js";
import { studio } from "../content/studio.js";

const SecurityDialog = forwardRef(function SecurityDialog(_props, ref) {
  const close = () => ref.current?.close();
  const { security, contact } = studio;
  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="security-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="dialog-head">
        <h2 id="security-title">
          <ShieldCheck size={20} color="var(--teal)" aria-hidden="true" />
          Security Policy
        </h2>
        <button type="button" className="icon-btn" onClick={close} aria-label="Close security policy">
          <X size={16} />
        </button>
      </div>
      <div className="dialog-body">
        <p>{security.summary}</p>
        <div>
          <h3>Architectural guarantees</h3>
          <ul className="check-list" style={{ marginTop: 10 }}>
            {security.guarantees.map((g) => (
              <li key={g}>
                <CircleCheck size={15} aria-hidden="true" />
                <span>{g}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Reporting a vulnerability</h3>
          <p style={{ marginTop: 8 }}>{security.reporting}</p>
          <p style={{ marginTop: 8 }}>
            Security contact:{" "}
            <ExtLink href={gmailComposeUrl(contact.email, "[SECURITY] Zelivon Labs Report")}>{contact.email}</ExtLink>{" "}
            (<a href={`mailto:${contact.email}?subject=${encodeURIComponent("[SECURITY] Zelivon Labs Report")}`}>mail app</a>).{" "}
            {security.responseTarget}
          </p>
        </div>
      </div>
    </dialog>
  );
});

export default SecurityDialog;
