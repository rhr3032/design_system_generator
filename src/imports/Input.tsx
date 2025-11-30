import svgPaths from "./svg-ku9u7ww5h5";

function LeadIcon() {
  return (
    <div className="relative shrink-0 size-5" data-name="Lead icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Lead icon">
          <rect fill="var(--fill-0, #3662E3)" height="20" rx="10" width="20" />
          <g id="Vector"></g>
        </g>
      </svg>
    </div>
  );
}

function TailIcon() {
  return (
    <div className="relative shrink-0 size-5" data-name="Tail icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Tail icon">
          <path d={svgPaths.p16356200} fill="var(--fill-0, #2F2B43)" fillOpacity="0.6" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TailIcon1() {
  return (
    <div className="relative shrink-0 size-5" data-name="Tail icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Tail icon">
          <path d={svgPaths.p1504ac00} fill="var(--fill-0, #2F2B43)" fillOpacity="0.6" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Field() {
  return (
    <div className="bg-[#ffffff] h-12 relative rounded-xl shrink-0 w-full" data-name="Field">
      <div className="flex flex-row items-center justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex gap-3 h-12 items-center justify-center px-4 py-0 relative w-full">
          <LeadIcon />
          <div className="basis-0 flex flex-col font-['Inter:Regular',_sans-serif] font-normal grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[14px] text-[rgba(47,43,67,0.8)] tracking-[-0.14px]">
            <p className="leading-[20px]">#2463eb</p>
          </div>
          <TailIcon />
          <TailIcon1 />
        </div>
      </div>
      <div className="absolute inset-0 pointer-events-none shadow-[0px_-1px_0px_0px_inset_rgba(47,43,67,0.1)]" />
      <div aria-hidden="true" className="absolute border border-[rgba(47,43,67,0.1)] border-solid inset-0 pointer-events-none rounded-xl shadow-[0px_1px_3px_0px_rgba(47,43,67,0.1)]" />
    </div>
  );
}

export default function Input() {
  return (
    <div className="content-stretch flex flex-col gap-2 items-start justify-start relative size-full" data-name="Input">
      <div className="flex flex-col font-['Inter:Medium',_sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#2f2b43] text-[16px] tracking-[-0.16px] w-full">
        <p className="leading-[24px]">{`Primary `}</p>
      </div>
      <Field />
    </div>
  );
}