import { LuCamera, LuScanLine, LuCompass } from "react-icons/lu";

const stepPresentation = [
  {
    Icon: LuCamera,
    position: "lg:ml-[4.3%]",
    connector:
      "absolute left-full top-[63px] -bottom-9 hidden w-[41.6%] rounded-tr-2xl border-r-2 border-t-2 border-dashed border-[#C08A3E] lg:block",
  },
  {
    Icon: LuScanLine,
    position: "lg:ml-[49.8%]",
    connector:
      "absolute right-full top-[87px] -bottom-9 hidden w-[41.6%] rounded-tl-2xl border-l-2 border-t-2 border-dashed border-[#C08A3E] lg:block",
  },
  {
    Icon: LuCompass,
    position: "lg:ml-[4.3%]",
    connector: "",
  },
];

export default function Steps({ section, items }) {
  return (
    <section className="mycontainer mx-auto py-10 text-center sm:py-14">
      <h2 className="mx-auto max-w-4xl text-3xl font-semibold leading-tight text-black sm:text-4xl lg:text-5xl">
        {section.titleLead}{" "}
        <span className="text-[#C08A3E]">
          {section.titleHighlight}
        </span>{" "}
        {section.titleTail}
      </h2>

      <p className="mx-auto mt-4 max-w-3xl text-base text-black sm:text-lg lg:text-xl">
        {section.subtitle}
      </p>

      <div className="mt-10 flex flex-col gap-6 text-left lg:mt-16 lg:gap-9">
        {items.map(({ title, text }, index) => {
          const { Icon, position, connector } = stepPresentation[index];

          return (
            <div
              key={title}
              className={`relative ml-6 rounded-[30px] bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.08)] lg:w-[49.2%] ${position}`}
            >
              <span className="absolute -left-6 -top-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#C08A3E] bg-white text-[#C08A3E] lg:-left-[45px] lg:h-[60px] lg:w-[60px]">
                <Icon
                  strokeWidth={1.5}
                  className="h-6 w-6 lg:h-[30px] lg:w-[30px]"
                />
              </span>

              <h3 className="text-xl font-semibold leading-7 text-black lg:text-[22px]">
                {title}
              </h3>
              <p className="mt-3 text-base leading-6 text-black">{text}</p>

              {connector && <span className={connector} />}
            </div>
          );
        })}
      </div>
    </section>
  );
}
