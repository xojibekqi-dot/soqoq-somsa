
import {
  Phone,
  ShoppingBag,
  Camera,
  Send,
  ArrowRight,
} from "lucide-react";

const contacts = [
  {
    title: "MUROJAAT UCHUN",
    value: "+998 94-519-80-79",
    button: "Qo‘ng‘iroq qilish",
    icon: Phone,
    link: "tel:+998945198079",
  },
  {
    title: "SOMSA BUYURTMA",
    value: "+998 94-519-80-79",
    button: "Buyurtma berish",
    icon: ShoppingBag,
    link: "tel:+998945198079",
  },
  {
    title: "INSTAGRAM",
    value: "@Soqoq-somsa",
    button: "Obuna bo‘lish",
    icon: Camera,
    link: "https://www.instagram.com/zarbdor_moskovski?jplx=MW1mcmNmeXFzMzFvNQ==",
  },
  {
    title: "TELEGRAM",
    value: "@Soqoq-somsa",
    button: "Bog‘lanish",
    icon: Send,
    link: "https://t.me/Soqoq-somsa",
  },
];

export default function Aziz() {
  return (
    <section
      id="aloqa"
      className="min-h-screen bg-[#FFF5E6] px-5 py-10 sm:py-12 lg:py-[58px] flex items-center justify-center"
    >
      <div className="w-full max-w-[1192px] mx-auto">
        <header className="text-center mb-8 sm:mb-10 lg:mb-[44px]">
          <span className="inline-flex h-[44px] items-center justify-center bg-[#F9D28B] text-[#542309] text-[17px] font-bold tracking-[4px] px-8 rounded-full mb-3 sm:mb-[5px]">
            BIZ BILAN
          </span>

          <h1 className="font-[var(--heading-font)] text-[48px] leading-[0.95] sm:text-[68px] lg:text-[82px] font-bold text-[#542309] tracking-[-3px]">
            Bog‘laning
          </h1>

          <div className="flex items-center justify-center gap-4 mt-3 sm:mt-2">
            <div className="w-[115px] sm:w-[150px] h-[2px] bg-[#542309]" />
            <span className="text-[#542309] text-[24px] leading-none">★</span>
            <div className="w-[115px] sm:w-[150px] h-[2px] bg-[#542309]" />
          </div>

          <p className="text-[#68452F] text-[18px] sm:text-[24px] lg:text-[27px] leading-tight mt-3">
            Savollaringiz bormi? Biz bilan bog‘laning!
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-[30px]">
          {contacts.map((contact, index) => {
            const Icon = contact.icon;

            return (
              <div
                key={index}
                className="group min-h-[250px] bg-[#FFFCF6] border border-[#F0DFC5] rounded-[26px] px-5 py-5 text-center shadow-[0_10px_30px_rgba(105,60,20,0.06)] hover:shadow-[0_18px_40px_rgba(105,60,20,0.13)] hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-[88px] h-[88px] mx-auto mb-4 rounded-full bg-[#F8C34F] flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  <Icon
                    size={38}
                    strokeWidth={2.5}
                    className="text-[#542309]"
                  />
                </div>

                <h2 className="text-[15px] sm:text-[16px] font-bold tracking-[1px] text-[#68452F] mb-[11px]">
                  {contact.title}
                </h2>

                <p className="text-[#542309] font-extrabold text-[18px] lg:text-[19px] leading-tight mb-[17px] break-words">
                  {contact.value}
                </p>

                <a
                  href={contact.link}
                  target={contact.link.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="h-[44px] w-full max-w-[218px] inline-flex items-center justify-center gap-2 bg-[#542309] text-white px-4 rounded-full text-[15px] font-semibold hover:bg-[#713716] transition-colors duration-300"
                >
                  <Icon size={17} />
                  {contact.button}
                  <ArrowRight size={16} />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
