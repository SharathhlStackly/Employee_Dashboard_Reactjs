import Section from "../components/Section";

export default function DocumentsTab({ docs, onPreview }) {
  return (
    <Section title="Documents" subtitle={`${docs.length} files`}>
      <div className="doc-list">
        {docs.map((doc) => (
          <div key={doc.id} className="doc-row" onClick={() => onPreview(doc)}>
            <div>
              <p className="doc-name">{doc.name}</p>
              <p className="doc-meta">{doc.type} • {doc.size} • Uploaded {doc.uploaded}</p>
            </div>
            <button className="link-btn">Preview</button>
          </div>
        ))}
      </div>
    </Section>
  );
}