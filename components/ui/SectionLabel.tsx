export default function SectionLabel({
  index,
  mobileIndex,
  children,
}: {
  index: string;
  mobileIndex?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="section-label">
      <span className="section-index">
        {mobileIndex ? <><span className="section-index-desktop">{index}</span><span className="section-index-mobile">{mobileIndex}</span></> : index}
      </span>
      <span>{children}</span>
    </div>
  );
}
