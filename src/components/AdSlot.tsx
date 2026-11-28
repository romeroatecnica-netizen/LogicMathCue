interface AdSlotProps {
  slotId: string;
  label: string;
}

export function AdSlot({ slotId, label }: AdSlotProps) {
  return (
    <aside
      aria-label={label}
      className="no-print mx-auto max-w-[1200px] px-4 sm:px-6 my-8"
    >
      {/* Media.net Contextual Ad Container (reserved min-height prevents CLS) */}
      <div
        id={slotId}
        data-ad-network="media-net"
        className="w-full min-h-[100px] rounded-xl border border-dashed border-[#CBD5E1] bg-white flex flex-col items-center justify-center px-4 py-3 text-center"
      >
        <span className="text-[11px] font-medium text-slate-400 tracking-wide">
          {label}
        </span>
        {/* Replace inner placeholder comment with live Media.net mntag script tag in production */}
      </div>
    </aside>
  );
}
