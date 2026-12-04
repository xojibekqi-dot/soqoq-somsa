
import React from "react";
import {
  MapPin,
  CalendarDays,
  Flame,
  Gamepad2,
  Store,
  Sun,
  Snowflake,
} from "lucide-react";

function Xojibek() {
  const locations = [
    {
      title: "Qishki joyimiz",
      description: "Qish faslida mehmonlarimizni kutib oladigan maskanimiz.",
      icon: <Snowflake size={28} />,
      search: "Soqoq Somsa qishki joyi",
    },
    {
      title: "Yozgi joyimiz",
      description: "Yoz faslida dam olish va mazali somsadan bahramand bo‘lish uchun maskanimiz.",
      icon: <Sun size={28} />,
      search: "Soqoq Somsa yozgi joyi",
    },
  ];

  return (
    <div className="min-h-screen bg-[#fff1e3] text-[#54230e]">
      {/* Sarlavha */}
      <section className="px-6 py-16 text-center">
        <p className="mb-3 font-semibold uppercase tracking-widest text-amber-700">
          Biz haqimizda
        </p>

        <h1 className="mb-5 text-4xl font-extrabold md:text-6xl">
          Soqoq Somsa
        </h1>

        <p className="mx-auto max-w-3xl text-lg leading-8 text-amber-950">
          Soqoq Somsa — mazali tandir somsalar, samimiy muhit
          va unutilmas hordiq maskani. Biz mehmonlarimizga
          nafaqat mazali taom, balki ajoyib taassurotlar ham
          ulashamiz!
        </p>
      </section>

      {/* Ma'lumotlar */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 pb-16 md:grid-cols-3">
        <div className="rounded-3xl bg-white p-8 text-center shadow-lg">
          <CalendarDays className="mx-auto mb-4 text-amber-700" size={40} />
          <h2 className="mb-2 text-xl font-bold">Tashkil topgan sana</h2>
          <p className="text-lg">20-aprel, 2026-yil</p>
        </div>

        <div className="rounded-3xl bg-white p-8 text-center shadow-lg">
          <Flame className="mx-auto mb-4 text-amber-700" size={40} />
          <h2 className="mb-2 text-xl font-bold">Kunlik somsa</h2>
          <p className="text-lg">Har kuni 10 ta tandir somsa</p>
        </div>

        <div className="rounded-3xl bg-white p-8 text-center shadow-lg">
          <Gamepad2 className="mx-auto mb-4 text-amber-700" size={40} />
          <h2 className="mb-2 text-xl font-bold">Ko‘ngilochar o‘yinlar</h2>
          <p className="text-lg">Turli xil qiziqarli o‘yinlar</p>
        </div>
      </section>

      {/* Bizning joylar */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="mb-10 text-center">
          <h2 className="mb-3 text-3xl font-extrabold md:text-4xl">
            Bizning ikki maskanimiz
          </h2>
          <p className="text-amber-900">
            Qishki va yozgi joylarimizda sizni kutamiz!
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {locations.map((place, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-3xl bg-white shadow-lg"
            >
              <div className="flex items-center gap-4 p-6">
                <div className="rounded-2xl bg-[#fff1e3] p-4 text-amber-800">
                  {place.icon}
                </div>

                <div>
                  <h3 className="text-2xl font-bold">{place.title}</h3>
                  <p className="mt-1 text-sm text-amber-900">
                    {place.description}
                  </p>
                </div>
              </div>

              <iframe
                title={place.title}
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  place.search
                )}&output=embed`}
                width="100%"
                height="300"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
              ></iframe>

              <div className="p-5">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    place.search
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-amber-800 hover:text-amber-600"
                >
                  <MapPin size={20} />
                  Xaritada ko‘rish
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* O'yinlar */}
      <section className="bg-[#54230e] px-6 py-16 text-center text-white">
        <Gamepad2 className="mx-auto mb-5 text-amber-300" size={48} />

        <h2 className="mb-5 text-3xl font-extrabold">
          Bizda turli xil o‘yinlar!
        </h2>

        <p className="mx-auto max-w-2xl text-lg leading-8 text-orange-100">
          Soqoq Somsa maskanida mehmonlarimiz uchun turli xil
          qiziqarli o‘yinlar va ko‘ngilochar tadbirlar tashkil
          etib turiladi. Bu yerda do‘stlaringiz va oilangiz
          bilan maroqli vaqt o‘tkazishingiz mumkin.
        </p>
      </section>

      {/* Yakuniy qism */}
      <section className="px-6 py-14 text-center">
        <Store className="mx-auto mb-4 text-amber-700" size={42} />

        <h2 className="mb-4 text-3xl font-extrabold">
          Soqoq Somsa — mazali ta’m va yaxshi kayfiyat!
        </h2>

        <p className="text-lg text-amber-950">
          Biz sizni doimo kutib qolamiz!
        </p>
      </section>
    </div>
  );
}

export default Xojibek;
