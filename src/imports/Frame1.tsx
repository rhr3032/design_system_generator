import svgPaths from "./svg-pvx5rg3fmg";

function Container() {
  return (
    <div className="content-stretch flex gap-2 items-center justify-start relative shrink-0 w-full" data-name="Container">
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[#2f2b43] text-[24px] text-nowrap tracking-[-0.384px]">
        <p className="leading-[32px] whitespace-pre">Generate</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col gap-0.5 items-start justify-start relative shrink-0 w-full" data-name="Container">
      <Container />
      <div className="font-['Inter:Regular',_sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(47,43,67,0.8)] tracking-[-0.16px] w-full">
        <p className="leading-[24px]">Instantly create stunning design system</p>
      </div>
    </div>
  );
}

function PaletteLine() {
  return (
    <div className="relative shrink-0 size-6" data-name="palette-line">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="palette-line">
          <path d={svgPaths.p2739bf80} fill="var(--fill-0, #3662E3)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-3 items-center justify-start relative shrink-0">
      <PaletteLine />
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[#2f2b43] text-[16px] text-nowrap tracking-[-0.16px]">
        <p className="leading-[24px] whitespace-pre">Colors</p>
      </div>
    </div>
  );
}

function ArrowDownSLine() {
  return (
    <div className="relative shrink-0 size-6" data-name="arrow-down-s-line">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="arrow-down-s-line">
          <path d={svgPaths.p2fc8d000} fill="var(--fill-0, #82808E)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[5px] items-center justify-end relative shrink-0">
      <div className="flex flex-col font-['Inter:Regular',_sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(47,43,67,0.8)] text-nowrap tracking-[-0.16px]">
        <p className="leading-[24px] whitespace-pre">HEX</p>
      </div>
      <ArrowDownSLine />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame5 />
      <Frame3 />
    </div>
  );
}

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
          <path d={svgPaths.p1fe2f180} fill="var(--fill-0, #2F2B43)" fillOpacity="0.6" id="Vector" />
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
          <div className="basis-0 flex flex-col font-['Inter:Regular',_sans-serif] font-normal grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[16px] text-[rgba(47,43,67,0.8)] tracking-[-0.16px]">
            <p className="leading-[24px]">#2463eb</p>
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

function Input() {
  return (
    <div className="content-stretch flex flex-col gap-2 items-start justify-start relative shrink-0 w-full" data-name="Input">
      <div className="flex flex-col font-['Inter:Medium',_sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#2f2b43] text-[16px] tracking-[-0.16px] w-full">
        <p className="leading-[24px]">{`Primary `}</p>
      </div>
      <Field />
    </div>
  );
}

function LeadIcon1() {
  return (
    <div className="relative shrink-0 size-5" data-name="Lead icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Lead icon">
          <rect fill="var(--fill-0, #E1AF45)" height="20" rx="10" width="20" />
          <g id="Vector"></g>
        </g>
      </svg>
    </div>
  );
}

function TailIcon2() {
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

function TailIcon3() {
  return (
    <div className="relative shrink-0 size-5" data-name="Tail icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Tail icon">
          <path d={svgPaths.p1fe2f180} fill="var(--fill-0, #2F2B43)" fillOpacity="0.6" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Field1() {
  return (
    <div className="bg-[#ffffff] h-12 relative rounded-xl shrink-0 w-full" data-name="Field">
      <div className="flex flex-row items-center justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex gap-3 h-12 items-center justify-center px-4 py-0 relative w-full">
          <LeadIcon1 />
          <div className="basis-0 flex flex-col font-['Inter:Regular',_sans-serif] font-normal grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[16px] text-[rgba(47,43,67,0.8)] tracking-[-0.16px]">
            <p className="leading-[24px]">#ebac24</p>
          </div>
          <TailIcon2 />
          <TailIcon3 />
        </div>
      </div>
      <div className="absolute inset-0 pointer-events-none shadow-[0px_-1px_0px_0px_inset_rgba(47,43,67,0.1)]" />
      <div aria-hidden="true" className="absolute border border-[rgba(47,43,67,0.1)] border-solid inset-0 pointer-events-none rounded-xl shadow-[0px_1px_3px_0px_rgba(47,43,67,0.1)]" />
    </div>
  );
}

function Input1() {
  return (
    <div className="content-stretch flex flex-col gap-2 items-start justify-start relative shrink-0 w-full" data-name="Input">
      <div className="flex flex-col font-['Inter:Medium',_sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#2f2b43] text-[16px] tracking-[-0.16px] w-full">
        <p className="leading-[24px] whitespace-pre-wrap">{`Secondary  `}</p>
      </div>
      <Field1 />
    </div>
  );
}

function LeadIcon2() {
  return (
    <div className="relative shrink-0 size-5" data-name="Lead icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Lead icon">
          <rect fill="var(--fill-0, #9DBEC6)" height="20" rx="10" width="20" />
          <g id="Vector"></g>
        </g>
      </svg>
    </div>
  );
}

function TailIcon4() {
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

function TailIcon5() {
  return (
    <div className="relative shrink-0 size-5" data-name="Tail icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Tail icon">
          <path d={svgPaths.p1fe2f180} fill="var(--fill-0, #2F2B43)" fillOpacity="0.6" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Field2() {
  return (
    <div className="bg-[#ffffff] h-12 relative rounded-xl shrink-0 w-full" data-name="Field">
      <div className="flex flex-row items-center justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex gap-3 h-12 items-center justify-center px-4 py-0 relative w-full">
          <LeadIcon2 />
          <div className="basis-0 flex flex-col font-['Inter:Regular',_sans-serif] font-normal grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[16px] text-[rgba(47,43,67,0.8)] tracking-[-0.16px]">
            <p className="leading-[24px]">#ebac24</p>
          </div>
          <TailIcon4 />
          <TailIcon5 />
        </div>
      </div>
      <div className="absolute inset-0 pointer-events-none shadow-[0px_-1px_0px_0px_inset_rgba(47,43,67,0.1)]" />
      <div aria-hidden="true" className="absolute border border-[rgba(47,43,67,0.1)] border-solid inset-0 pointer-events-none rounded-xl shadow-[0px_1px_3px_0px_rgba(47,43,67,0.1)]" />
    </div>
  );
}

function Input2() {
  return (
    <div className="content-stretch flex flex-col gap-2 items-start justify-start relative shrink-0 w-full" data-name="Input">
      <div className="flex flex-col font-['Inter:Medium',_sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#2f2b43] text-[16px] tracking-[-0.16px] w-full">
        <p className="leading-[24px]">Accent</p>
      </div>
      <Field2 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col gap-3.5 items-start justify-start relative shrink-0 w-full">
      <Input />
      <Input1 />
      <Input2 />
    </div>
  );
}

function LeadIcon3() {
  return (
    <div className="relative shrink-0 size-5" data-name="Lead icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Lead icon">
          <path d={svgPaths.p1030cfc0} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex gap-2 items-center justify-start relative shrink-0" data-name="Container">
      <LeadIcon3 />
      <div className="flex flex-col font-['Inter:Medium',_sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#000000] text-[16px] text-center text-nowrap tracking-[-0.16px]">
        <p className="leading-[24px] whitespace-pre">Generate random</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#ffffff] relative rounded-xl shrink-0 w-full" data-name="Button">
      <div className="flex flex-row items-center justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex gap-2 items-center justify-center px-4 py-3 relative w-full">
          <Container2 />
        </div>
      </div>
      <div className="absolute inset-0 pointer-events-none shadow-[0px_-1px_0px_0px_inset_rgba(47,43,67,0.1)]" />
      <div aria-hidden="true" className="absolute border border-[rgba(47,43,67,0.1)] border-solid inset-0 pointer-events-none rounded-xl shadow-[0px_1px_3px_0px_rgba(47,43,67,0.1)]" />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col gap-5 items-start justify-start relative shrink-0 w-full">
      <Frame2 />
      <Frame7 />
      <Button />
    </div>
  );
}

function Text() {
  return (
    <div className="relative shrink-0 size-6" data-name="text">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="text">
          <path d="M13 6V21H11V6H5V4H19V6H13Z" fill="var(--fill-0, #3662E3)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-3 items-center justify-start relative shrink-0">
      <Text />
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[#2f2b43] text-[16px] text-nowrap tracking-[-0.16px]">
        <p className="leading-[24px] whitespace-pre">Typography</p>
      </div>
    </div>
  );
}

function ArrowDownSLine1() {
  return (
    <div className="relative shrink-0 size-6" data-name="arrow-down-s-line">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="arrow-down-s-line">
          <path d={svgPaths.p2fc8d000} fill="var(--fill-0, #82808E)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex gap-[5px] items-center justify-end relative shrink-0">
      <div className="flex flex-col font-['Inter:Regular',_sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(47,43,67,0.8)] text-nowrap tracking-[-0.16px]">
        <p className="leading-[24px] whitespace-pre">Inter</p>
      </div>
      <ArrowDownSLine1 />
    </div>
  );
}

function Item() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="_Item">
      <Frame4 />
      <Frame8 />
    </div>
  );
}

function WindowFill() {
  return (
    <div className="relative shrink-0 size-6" data-name="window-fill">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="window-fill">
          <path d={svgPaths.p3b0c6200} fill="var(--fill-0, #3662E3)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex gap-3 items-center justify-start relative shrink-0">
      <WindowFill />
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[#2f2b43] text-[16px] text-nowrap tracking-[-0.16px]">
        <p className="leading-[24px] whitespace-pre">Platform</p>
      </div>
    </div>
  );
}

function ArrowDownSLine2() {
  return (
    <div className="relative shrink-0 size-6" data-name="arrow-down-s-line">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="arrow-down-s-line">
          <path d={svgPaths.p2fc8d000} fill="var(--fill-0, #82808E)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex gap-[5px] items-center justify-end relative shrink-0">
      <div className="flex flex-col font-['Inter:Regular',_sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(47,43,67,0.8)] text-nowrap tracking-[-0.16px]">
        <p className="leading-[24px] whitespace-pre">React /Web</p>
      </div>
      <ArrowDownSLine2 />
    </div>
  );
}

function Item1() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="_Item">
      <Frame9 />
      <Frame10 />
    </div>
  );
}

function Container3() {
  return (
    <div className="box-border content-stretch flex flex-col gap-4 items-start justify-start pb-5 pt-0 px-0 relative shrink-0 w-full" data-name="Container">
      <Item />
      <Item1 />
    </div>
  );
}

function LeadIcon4() {
  return (
    <div className="relative shrink-0 size-5" data-name="Lead icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Lead icon">
          <path d={svgPaths.p188e86c0} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex gap-2 items-center justify-start relative shrink-0" data-name="Container">
      <LeadIcon4 />
      <div className="flex flex-col font-['Inter:Medium',_sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[16px] text-center text-nowrap tracking-[-0.16px]">
        <p className="leading-[24px] whitespace-pre">Export Design system</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#3662e3] relative rounded-xl shadow-[0px_1px_3px_0px_rgba(47,43,67,0.1)] shrink-0 w-full" data-name="Button">
      <div className="flex flex-row items-center justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex gap-2 items-center justify-center px-4 py-3 relative w-full">
          <Container4 />
        </div>
      </div>
      <div className="absolute inset-0 pointer-events-none shadow-[0px_-1px_0px_0px_inset_rgba(47,43,67,0.1)]" />
    </div>
  );
}

function Pricing01FalseFalse() {
  return (
    <div className="absolute bg-[#ffffff] box-border content-stretch flex flex-col gap-6 items-start justify-start left-0 p-[24px] rounded-3xl top-0 w-96" data-name="Pricing/01/False/False">
      <div aria-hidden="true" className="absolute border border-[rgba(47,43,67,0.1)] border-solid inset-0 pointer-events-none rounded-3xl" />
      <Container1 />
      <Frame6 />
      <div className="h-0 relative shrink-0 w-full" data-name="Divider">
        <div className="absolute bottom-[-0.5px] left-0 right-0 top-[-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 336 2">
            <path d="M0 1H336" id="Divider" stroke="var(--stroke-0, #2F2B43)" strokeOpacity="0.1" />
          </svg>
        </div>
      </div>
      <Container3 />
      <Button1 />
    </div>
  );
}

export default function Frame1() {
  return (
    <div className="relative size-full">
      <Pricing01FalseFalse />
    </div>
  );
}