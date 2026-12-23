import { ArrowDownToLine, ArrowUpRight, ChevronLeft, ChevronRight, Eye, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useRef, useState, type CSSProperties } from 'react';
import { certifications, type Certification } from '../../data/certifications';
import './certifications.css';

const asset = import.meta.env.BASE_URL;
const zoomStep = 25;
const minZoom = 100;
const maxZoom = 300;

function CertificateCard({ certificate }: { certificate: Certification }) {
  const previewDialog = useRef<HTMLDialogElement>(null);
  const previewScroll = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(minZoom);
  const [pageIndex, setPageIndex] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);
  const headingId = `${certificate.id}-preview-heading`;
  const { title, issuer, institution, completion, dateLabel, duration, score, achievement, preview, additionalPreviews, pdf, verificationUrl } = certificate;
  const pages = [preview, ...(additionalPreviews ?? [])];
  const activePage = pages[pageIndex];
  const sheetStyle = { '--certificate-aspect': activePage.width / activePage.height } as CSSProperties;
  const facts = [
    { label: 'Issuing organization', value: issuer },
    { label: 'Conducting institution', value: institution },
    { label: dateLabel ?? 'Completion period', value: completion },
    { label: 'Course duration', value: duration },
    { label: 'Final score', value: score },
    { label: 'Achievement', value: achievement },
  ];

  function openPreview() {
    setZoom(minZoom);
    setPageIndex(0);
    setPreviewOpen(true);
    previewDialog.current?.showModal();
  }

  function changePage(step: number) {
    setPageIndex((index) => Math.max(0, Math.min(pages.length - 1, index + step)));
    setZoom(minZoom);
    previewScroll.current?.scrollTo(0, 0);
  }

  return (
    <article className="certificate-card" id={certificate.id}>
      <img className="certificate-thumbnail" src={asset + preview.src} alt={`${issuer} certificate for ${title}`}
        width={preview.width} height={preview.height} loading="lazy" decoding="async" />
      <div className="certificate-details">
        <h3>{title}</h3>
        <dl className="certificate-facts">
          {facts.map(({ label, value }) => value && <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <div className="certificate-actions">
          <button className="button button-primary" type="button" onClick={openPreview}>
            <Eye size={17} aria-hidden="true" /> View Certificate
          </button>
          <a className="button" href={asset + pdf} download><ArrowDownToLine size={17} aria-hidden="true" /> Download Certificate</a>
          {verificationUrl && <a className="button" href={verificationUrl} target="_blank" rel="noopener noreferrer">
            <ArrowUpRight size={17} aria-hidden="true" /> Verify Certificate
          </a>}
        </div>
      </div>
      <dialog className="certificate-preview" ref={previewDialog} aria-labelledby={headingId} onClose={() => setPreviewOpen(false)}>
        <div className="certificate-toolbar">
          <h4 id={headingId}>{title}</h4>
          {pages.length > 1 && (
            <div className="certificate-pages" role="group" aria-label="Certificate pages">
              <button type="button" aria-label="Previous page" onClick={() => changePage(-1)} disabled={pageIndex === 0}>
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <span role="status">Page {pageIndex + 1} of {pages.length}</span>
              <button type="button" aria-label="Next page" onClick={() => changePage(1)} disabled={pageIndex === pages.length - 1}>
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          )}
          <div className="certificate-zoom" role="group" aria-label="Zoom controls">
            <button type="button" aria-label="Zoom out" onClick={() => setZoom((value) => Math.max(minZoom, value - zoomStep))} disabled={zoom <= minZoom}><ZoomOut size={19} aria-hidden="true" /></button>
            <button type="button" aria-label={`Reset zoom, currently ${zoom}%`} onClick={() => setZoom(minZoom)}>{zoom}%</button>
            <button type="button" aria-label="Zoom in" onClick={() => setZoom((value) => Math.min(maxZoom, value + zoomStep))} disabled={zoom >= maxZoom}><ZoomIn size={19} aria-hidden="true" /></button>
          </div>
          <button className="certificate-close" type="button" autoFocus onClick={() => previewDialog.current?.close()}>
            <X size={19} aria-hidden="true" /> Close
          </button>
        </div>
        <div className="certificate-scroll" ref={previewScroll} role="region" aria-label="Certificate image" tabIndex={0}>
          <div className="certificate-sheet" style={sheetStyle}>
            {previewOpen && <img src={asset + activePage.src} alt={`${issuer} certificate for ${title}`} width={activePage.width} height={activePage.height} style={{ width: `${zoom}%` }} />}
          </div>
        </div>
      </dialog>
    </article>
  );
}

export function Certifications() {
  return (
    <section className="section-wrap content-section" id="certifications" tabIndex={-1} aria-labelledby="certifications-heading">
      <div className="section-heading"><h2 id="certifications-heading">Certifications</h2></div>
      <div className="certification-list">
        {certifications.map((certificate) => <CertificateCard certificate={certificate} key={certificate.id} />)}
      </div>
    </section>
  );
}
