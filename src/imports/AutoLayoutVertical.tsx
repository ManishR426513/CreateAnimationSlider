function AutoLayoutVertical() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start not-italic relative shrink-0 text-white w-[708px]" data-name="Auto Layout Vertical">
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[1.2] min-w-full relative shrink-0 text-[64px] w-[min-content]">Trusted by industry leaders for expert solutions</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[1.4] relative shrink-0 text-[20px] w-[608px]">Delivering reliable, high-quality consulting and services tailored to meet the needs of top-performing organizations</p>
    </div>
  );
}

function AutoLayoutHorizontal() {
  return (
    <div className="bg-[rgba(0,0,0,0.4)] box-border content-stretch flex gap-[3px] h-[48px] items-center justify-center px-[24px] py-[16px] relative rounded-[100px] shadow-[0px_100px_80px_0px_rgba(0,0,0,0.07),0px_41.778px_33.422px_0px_rgba(0,0,0,0.05),0px_22.336px_17.869px_0px_rgba(0,0,0,0.04)] shrink-0" data-name="Auto Layout Horizontal">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-nowrap text-white whitespace-pre">Learn More</p>
    </div>
  );
}

function AutoLayoutHorizontal1() {
  return (
    <div className="bg-[rgba(0,115,255,0.8)] box-border content-stretch flex gap-[3px] h-[48px] items-center justify-center px-[24px] py-[16px] relative rounded-[100px] shadow-[0px_100px_80px_0px_rgba(0,0,0,0.07),0px_41.778px_33.422px_0px_rgba(0,0,0,0.05),0px_22.336px_17.869px_0px_rgba(0,0,0,0.04)] shrink-0" data-name="Auto Layout Horizontal">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-nowrap text-white whitespace-pre">Get Started</p>
    </div>
  );
}

function AutoLayoutHorizontal2() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="Auto Layout Horizontal">
      <AutoLayoutHorizontal />
      <AutoLayoutHorizontal1 />
    </div>
  );
}

function Content() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[48px] items-start mr-[-1100px] relative shrink-0 w-[1192px]" data-name="content-1">
      <AutoLayoutVertical />
      <AutoLayoutHorizontal2 />
    </div>
  );
}

function AutoLayoutVertical1() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start not-italic relative shrink-0 text-white w-[708px]" data-name="Auto Layout Vertical">
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[1.2] min-w-full relative shrink-0 text-[64px] w-[min-content]">Collaborating with industry giants for impactful outcomes</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[1.4] relative shrink-0 text-[20px] w-[608px]">Partnering with leading businesses to create strategies that achieve measurable success and lasting results.</p>
    </div>
  );
}

function AutoLayoutHorizontal3() {
  return (
    <div className="bg-[rgba(0,0,0,0.4)] box-border content-stretch flex gap-[3px] h-[48px] items-center justify-center px-[24px] py-[16px] relative rounded-[100px] shadow-[0px_100px_80px_0px_rgba(0,0,0,0.07),0px_41.778px_33.422px_0px_rgba(0,0,0,0.05),0px_22.336px_17.869px_0px_rgba(0,0,0,0.04)] shrink-0" data-name="Auto Layout Horizontal">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-nowrap text-white whitespace-pre">Explore Our Services</p>
    </div>
  );
}

function AutoLayoutHorizontal4() {
  return (
    <div className="bg-[rgba(0,115,255,0.8)] box-border content-stretch flex gap-[3px] h-[48px] items-center justify-center px-[24px] py-[16px] relative rounded-[100px] shadow-[0px_100px_80px_0px_rgba(0,0,0,0.07),0px_41.778px_33.422px_0px_rgba(0,0,0,0.05),0px_22.336px_17.869px_0px_rgba(0,0,0,0.04)] shrink-0" data-name="Auto Layout Horizontal">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-nowrap text-white whitespace-pre">Contact Us</p>
    </div>
  );
}

function AutoLayoutHorizontal5() {
  return (
    <div className="content-stretch flex gap-[40px] items-start relative shrink-0" data-name="Auto Layout Horizontal">
      <AutoLayoutHorizontal3 />
      <AutoLayoutHorizontal4 />
    </div>
  );
}

function Content1() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[48px] items-start mr-[-1100px] opacity-0 relative shrink-0 w-[1192px]" data-name="content-2">
      <AutoLayoutVertical1 />
      <AutoLayoutHorizontal5 />
    </div>
  );
}

function AutoLayoutVertical2() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start not-italic relative shrink-0 text-white w-[708px]" data-name="Auto Layout Vertical">
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[1.2] min-w-full relative shrink-0 text-[64px] w-[min-content]">Driving success for companies across industries</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[1.4] relative shrink-0 text-[20px] w-[608px]">Empowering businesses with innovative solutions that foster growth, efficiency, and excellence in every sector.</p>
    </div>
  );
}

function AutoLayoutHorizontal6() {
  return (
    <div className="bg-[rgba(0,0,0,0.4)] box-border content-stretch flex gap-[3px] h-[48px] items-center justify-center px-[24px] py-[16px] relative rounded-[100px] shadow-[0px_100px_80px_0px_rgba(0,0,0,0.07),0px_41.778px_33.422px_0px_rgba(0,0,0,0.05),0px_22.336px_17.869px_0px_rgba(0,0,0,0.04)] shrink-0" data-name="Auto Layout Horizontal">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-nowrap text-white whitespace-pre">View Case Studies</p>
    </div>
  );
}

function AutoLayoutHorizontal7() {
  return (
    <div className="bg-[rgba(0,115,255,0.8)] box-border content-stretch flex gap-[3px] h-[48px] items-center justify-center px-[24px] py-[16px] relative rounded-[100px] shadow-[0px_100px_80px_0px_rgba(0,0,0,0.07),0px_41.778px_33.422px_0px_rgba(0,0,0,0.05),0px_22.336px_17.869px_0px_rgba(0,0,0,0.04)] shrink-0" data-name="Auto Layout Horizontal">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-nowrap text-white whitespace-pre">Partner With Us</p>
    </div>
  );
}

function AutoLayoutHorizontal8() {
  return (
    <div className="content-stretch flex gap-[40px] items-start relative shrink-0" data-name="Auto Layout Horizontal">
      <AutoLayoutHorizontal6 />
      <AutoLayoutHorizontal7 />
    </div>
  );
}

function Content2() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[48px] items-start mr-[-1100px] opacity-0 relative shrink-0 w-[1192px]" data-name="content-3">
      <AutoLayoutVertical2 />
      <AutoLayoutHorizontal8 />
    </div>
  );
}

export default function AutoLayoutVertical3() {
  return (
    <div className="relative size-full" data-name="Auto Layout Vertical">
      <div className="size-full">
        <div className="box-border content-stretch flex items-start pl-[160px] pr-[1260px] py-[180px] relative size-full">
          <Content />
          <Content1 />
          <Content2 />
        </div>
      </div>
    </div>
  );
}