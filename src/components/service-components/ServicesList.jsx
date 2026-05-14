import { useState } from "react";
import { services } from "@/data/ServicesData";
import { RightArrowIcon } from "@/components/common-components/icons";
import CheckBoxIcon from "@/assets/checkbox.png";

export default function ServicesList() {

  const [activeService, setActiveService] = useState(0);
  const [openIndex, setOpenIndex] = useState(null);

  const service = services[activeService];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 px-6 lg:px-20">

      {/* ================= MOBILE ACCORDION ================= */}
      <div className="lg:hidden space-y-6">

        {services.map((serviceItem, index) => {

          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              className="border rounded-xl overflow-hidden shadow-sm"
            >

              <button
                onClick={() => toggleAccordion(index)}
                className="w-full flex justify-between items-center px-6 py-5 text-left font-semibold text-lg"
              >
                {serviceItem.title}

                <span
                  className={`transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </button>

              {isOpen && (
                <div className="px-6 pb-6 space-y-6">

                  {serviceItem.description.map((para, i) => (
                    <p key={i} className="text-gray-600 text-lg leading-relaxed">
                      {para}
                    </p>
                  ))}

                  {serviceItem.subtitle && (
                    <h4 className="font-semibold text-lg text-[#FF9A32]">
                      {serviceItem.subtitle}
                    </h4>
                  )}

                  {serviceItem.points && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {serviceItem.points.map((point, i) => (
                        <div
                          key={i}
                          className="bg-[#FF9A3208] border border-[#FF9A3250] rounded-xl p-5 flex items-start gap-3 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                          >
                          <img
                            src={CheckBoxIcon}
                            alt="check"
                            className="w-5 h-5 mt-0.5 shrink-0"
                          />
                          <span className="text-sm font-semibold text-slate-700 leading-relaxed">
                            {point}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                  {serviceItem.ending && (
                    <p className="text-gray-700 font-medium">
                      {serviceItem.ending}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* ================= DESKTOP LAYOUT ================= */}
      <div className="hidden lg:grid lg:grid-cols-[420px_1fr] gap-12">
        <div className="flex flex-col gap-5">
          {services.map((serviceItem, index) => {
            const isActive = activeService === index;

            return (
              <button
                key={index}
                onClick={() => setActiveService(index)}
                className={`
                  flex items-center justify-between
                  px-6 py-5 rounded-xl
                  text-left text-lg font-semibold
                  transition-all duration-300

                  ${isActive
                    ? "bg-[#60418510] text-[#114C5A] border-2 border-[#114C5A] shadow-sm"
                    : "bg-[#114C5A10] text-[#114C5A] hover:bg-[#114C5A20] hover:text-[#114C5A]"
                  }
                `}
              >

                {/* TEXT */}
                <span>{serviceItem.title}</span>

                {/* ARROW */}
                <span
                  className={`transition-all duration-300 ${
                    isActive ? "translate-x-0 opacity-100" : "translate-x-2 opacity-50"
                  }`}
                >
                  <RightArrowIcon
                    size={18}
                    color={isActive ? "#604185" : "#1e293b"}
                  />
                </span>
              </button>
            );
          })}
        </div>

        {/* RIGHT SIDE CONTENT */}
        <div className="space-y-6 max-w-2xl">
          <h3 className="text-3xl font-bold text-[#FF9A32]">
            {service.title}
          </h3>

          {service.description.map((para, i) => (
            <p key={i} className="text-gray-600 text-lg leading-relaxed">
              {para}
            </p>
          ))}

          {service.subtitle && (
            <h4 className="font-semibold text-lg text-[#FF9A32]">
              {service.subtitle}
            </h4>
          )}

          {service.points && (
  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
    {service.points.map((point, i) => (
      <div
        key={i}
        className="
  bg-[#FF9A3208]
  border border-[#FF9A3250]
  rounded-xl
  p-5
  flex items-start gap-3
  hover:shadow-md
  hover:-translate-y-1
  transition-all duration-300
"
      >
        <img
  src={CheckBoxIcon}
  alt="check"
  className="w-5 h-5 mt-0.5 shrink-0"
/>

<span className="text-sm font-semibold text-slate-700 leading-relaxed">
  {point}
</span>
      </div>
    ))}
  </div>
)}

          {service.ending && (
            <p className="text-gray-700 font-medium">
              {service.ending}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}