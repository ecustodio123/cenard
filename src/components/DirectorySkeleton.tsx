import { DIRECTORY_PAGE_SIZE } from "../lib/arbitrator-directory";

export function DirectorySkeleton({ label, columns }: { label: string; columns: number }) {
  const cells = Array.from({ length: columns }, (_, index) => (
    <div className="arb-skeleton-cell" key={index}><span className="arb-skeleton-bar" /></div>
  ));

  return <div className="arb-skeleton">
    <span className="sr-only" role="status">{label}</span>
    <div aria-hidden="true">
      <div className="resource-results arb-skeleton-summary">
        <span className="arb-skeleton-bar" />
        <span className="arb-skeleton-bar" />
      </div>
      <div className="arb-directory-context"><span className="arb-skeleton-bar" /></div>
      <div className="arb-skeleton-list">
        <div className="arb-skeleton-row arb-skeleton-header">{cells}</div>
        {Array.from({ length: DIRECTORY_PAGE_SIZE }, (_, index) => (
          <div className="arb-skeleton-row" key={index}>{cells}</div>
        ))}
      </div>
    </div>
  </div>;
}
