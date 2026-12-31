// AdSense placeholder — replace with real ad unit code after AdSense approval.
// Keep empty until approved: no fake ads.
export default function AdSlot({ label = 'مساحة إعلانية' }: { label?: string }) {
  return <div className="ad-slot" aria-hidden="true">{label}</div>;
}
