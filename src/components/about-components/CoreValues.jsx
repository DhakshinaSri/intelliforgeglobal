import React from 'react';
import {
  Lightbulb,
  ShieldCheck,
  TrendingUp,
  Award,
  Users
} from 'lucide-react';

const valuesData = [
  {
    title: "Innovation",
    description:
      "We continuously explore modern technologies and creative approaches to deliver meaningful solutions.",
    Icon: Lightbulb,
    colorClass: "text-amber-500",
    bgClass: "bg-amber-100"
  },
  {
    title: "Integrity",
    description:
      "We believe in transparency, professionalism, and ethical business practices.",
    Icon: ShieldCheck,
    colorClass: "text-blue-500",
    bgClass: "bg-blue-100"
  },
  {
    title: "Client Success",
    description:
      "Our success is measured by the growth and satisfaction of our clients.",
    Icon: TrendingUp,
    colorClass: "text-emerald-500",
    bgClass: "bg-emerald-100"
  },
  {
    title: "Quality",
    description:
      "We maintain high standards in every stage of development and delivery.",
    Icon: Award,
    colorClass: "text-purple-500",
    bgClass: "bg-purple-100"
  },
  {
    title: "Collaboration",
    description:
      "We believe great products are built through teamwork and strong partnerships.",
    Icon: Users,
    colorClass: "text-rose-500",
    bgClass: "bg-rose-100"
  }
];

export default function CoreValues() {
  return (
    <section className="w-full py-24 px-6 lg:px-12 bg-gray-50 relative">

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Side */}
        <div className="lg:col-span-4 lg:sticky lg:top-32 mb-8 lg:mb-0">

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight">
            Our Core Values
          </h2>

          <div className="w-20 h-1.5 bg-[#4884DF] mt-6 rounded-full"></div>

          <p className="mt-8 text-gray-600 text-lg md:text-xl leading-relaxed pr-4">
            These fundamental principles shape our culture, guide our
            decisions, and drive the success we deliver to our partners.
          </p>

        </div>

        {/* Right Side */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">

          {valuesData.map((value, index) => {

            const {
              title,
              description,
              Icon,
              colorClass,
              bgClass
            } = value;

            return (
              <div
                key={index}
                className={`bg-white rounded-2xl p-8 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 flex flex-col items-start ${
                  index === 4 ? 'sm:col-span-2' : ''
                }`}
              >

                <div
                  className={`p-4 rounded-xl ${bgClass} ${colorClass} mb-6`}
                >
                  <Icon size={32} strokeWidth={2} />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {title}
                </h3>

                <p className="text-gray-600 text-base leading-relaxed">
                  {description}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}