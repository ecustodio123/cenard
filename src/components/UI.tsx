import {
  FileText,
  Info,
} from "lucide-react";
import { Link } from "react-router";
import type { ReactNode } from "react";
import type { InstitutionalDocument } from "../data/documents";

export function ArrowLink({
  to,
  children,
  className = "",
}: {
  to: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link to={to} className={`text-link ${className}`}>
      {children}
    </Link>
  );
}
export function ButtonLink({
  to,
  children,
  secondary = false,
}: {
  to: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link className={`button ${secondary ? "button-secondary" : ""}`} to={to}>
      {children}
    </Link>
  );
}
export function ExternalLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`text-link ${className}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <span className="sr-only"> (abre en otra pestaña)</span>
    </a>
  );
}
export function Eyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p className={`eyebrow ${light ? "eyebrow-light" : ""}`}>
      <span />
      {children}
    </p>
  );
}
export function SectionHeading({
  label,
  title,
  children,
}: {
  label: string;
  title?: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <Eyebrow>{label}</Eyebrow>
        {title && <h2>{title}</h2>}
      </div>
      {children && <div className="heading-aside">{children}</div>}
    </div>
  );
}
export function InfoNote({
  children,
  title,
}: {
  children: ReactNode;
  title?: string;
}) {
  return (
    <aside className="info-note">
      <Info size={20} aria-hidden="true" />
      <div>
        {title && <strong>{title}</strong>}
        <div>{children}</div>
      </div>
    </aside>
  );
}
export function PageIntro({
  title,
  description,
  section,
  className = "",
}: {
  title: string;
  description: string;
  section: string;
  className?: string;
}) {
  return (
    <section className={`page-intro ${className}`}>
      <div className="container">
        <Eyebrow>{section}</Eyebrow>
        <h1 tabIndex={-1}>{title}</h1>
        <p className="lead">{description}</p>
      </div>
    </section>
  );
}
export function DocumentLink({ href, className, children }: {
  href: string | null;
  className: string;
  children: ReactNode;
}) {
  return href
    ? <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
    : <div className={className}>{children}</div>;
}

export function ServiceDocumentRow({ document }: { document: InstitutionalDocument }) {
  return (
    <DocumentLink className="arbitration-document" href={document.urlPublic}>
      <span><span className="arbitration-document-title">{document.title}</span><span className="arbitration-document-type">{document.type} · PDF</span></span>
      <span className="arbitration-pdf-action">{document.urlPublic ? <>Ver PDF<span className="sr-only"> · abre en otra pestaña</span></> : "Documento pendiente"}</span>
    </DocumentLink>
  );
}

export function DocumentRow({
  title,
  subtitle,
  href,
  services = [],
}: {
  title: string;
  subtitle: string;
  href: string | null;
  services?: string[];
}) {
  return (
    <DocumentLink className="document-row" href={href}>
      <span className="file-icon">
        <FileText size={23} aria-hidden="true" />
      </span>
      <span className="document-text">
        <span className="document-title">{title}</span>
        {services.length > 0 && (
          <span className="document-services">
            {services.map((service) => (
              <span className="tag" key={service}>
                {service}
              </span>
            ))}
          </span>
        )}
        <span className="document-subtitle">{subtitle}</span>
      </span>
      <span className={href ? "document-action" : "document-pending"}>
        {href ? <>Ver PDF<span className="sr-only"> · abre en otra pestaña</span></> : "Documento pendiente"}
      </span>
    </DocumentLink>
  );
}
export function EmptyState({ reset }: { reset: () => void }) {
  return (
    <div className="empty-state">
      <FileText size={30} aria-hidden="true" />
      <h3>No encontramos resultados</h3>
      <p>Prueba con otro término o restablece los filtros.</p>
      <button className="button button-secondary" onClick={reset}>
        Restablecer filtros
      </button>
    </div>
  );
}
