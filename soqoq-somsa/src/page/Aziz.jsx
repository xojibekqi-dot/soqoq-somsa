
import React from "react";
import {
  Phone,
  ShoppingBag,
  Instagram,
  Send,
} from "lucide-react";

const contacts = [
  {
    title: "Murojaat uchun",
    value: "+998 97 330 21 11",
    icon: Phone,
    link: "tel:+998973302111",
  },
  {
    title: "Zakaz somsa",
    value: "+998 98 000 06 04",
    icon: ShoppingBag,
    link: "tel:+998980000604",
  },
  {
    title: "Instagram",
    value: "@muhsina_dollar_somsa",
    icon: Instagram,
    link: "https://instagram.com/muhsina_dollar_somsa",
  },
  {
    title: "Telegram",
    value: "@muhsina_oshxonasi",
    icon: Send,
    link: "https://t.me/muhsina_oshxonasi",
  },
];

function Aziz() {
  return (
    <section
      id="contact"
      className="bg-[#fff1e3] py-20 px-5"
    >
      <div className="max-w-6xl mx-auto">

        {/* Sarlavha */}
        <div className="text-center mb-12">
          <p className="text-[#c58a25] font-bold tracking-[4px]">
            BIZ BILAN
          </p>

          <h2 className="text-4xl md:text-5xl font-black text-[#54230e] mt-3">
            Bog'laning
          </h2>

          <div className="flex justify-center items-center gap-3 mt-4 text-[#d99b2b]">
            <span>──────</span>
            <span>★</span>
            <span>──────</span>
          </div>

          <p className="text-[#805c49] mt-4">
            Biz bilan bog'laning va buyurtma bering!
          </p>
        </div>

        {/* Kontakt kartochkalari */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {contacts.map((item, index) => {
            const Icon = item.icon;

            return (
              <a
                key={index}
                href={item.link}
                target={index > 1 ? "_blank" : undefined}
                rel={index > 1 ? "noreferrer" : undefined}
                className="bg-[#54230e] rounded-2xl p-8 text-center
                border border-[#79502d] hover:-translate-y-2
                hover:shadow-xl transition duration-300"
              >
                <div className="w-16 h-16 mx-auto rounded-full
                  bg-[#68401f] border border-[#c99b43]
                  flex items-center justify-center mb-6">

                  <Icon
                    size={27}
                    className="text-[#e6b84f]"
                  />
                </div>

                <h3 className="text-[#e6c995] text-sm font-bold mb-3 uppercase tracking-wider">
                  {item.title}
                </h3>

                <p className="text-white font-semibold text-sm break-words">
                  {item.value}
                </p>

              </a>
            );
          })}

        </div>

        <div className="text-center mt-12">
          <p className="text-[#805c49] font-medium">
            🥟 Soqoq Somsa — An'anaviy ta'm, doim siz bilan!
          </p>
        </div>

      </div>
    </section>
  );
}

export default Aziz;
