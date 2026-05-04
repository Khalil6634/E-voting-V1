import Navbar from "@/components/layout/Navbar/Navbar";
import { CardsContent } from "@/components/layout/Cards/Cards";
import Typography from "@/components/layout/Typography/Typography";
import Banner from "@/components/layout/Banner/Banner";
import Accordition from "@/components/layout/Accordition/Accordition";
import { Cardsexplanation } from "@/components/layout/Cards/Cards";
import { MainItemCardsContent } from "@/ItemsComponent/ItemsComponent";
import { Link } from "react-router";
import { Button } from "@base-ui/react";

const Home = () => {
  return (
    <>
      <header className="z-10 absolute">
        <Navbar />
      </header>
      <section>
        <Banner
          children2Headline={
            <h1 className="mb-4 max-md:text-5xl text-shadow-gray-700 text-6xl font-extrabold tracking-tight leading-none text-yellow-500 max-lg:text-6xl dark:text-white mt-12">
              Voting Lebih Mudah
            </h1>
          }
          children3Title={
            <p className="mb-8 text-[15px] max-md:text-[8px] text-white max-md:font-bold sm:px-16 xl:px-48 dark:text-gray-400">
              Hai User, Aspirasimu sangat berharga. Silakan masuk ke akunmu atau
              daftar akun baru untuk mulai memilih kandidat jagoanmu.
            </p>
          }
          children4Button={
            <>
              <Button className="w-45 max-md:w-30 max-md:text-xs bg-yellow-500 p-3 max-md:p-2 font-semibold text-xl text-white">
                Lihat Formatur
              </Button>
              <Button className="w-40 max-md:w-30 max-md:text-xs bg-gray-600 p-3 max-md:p-2 font-semibold text-xl text-white">
                Login
              </Button>
            </>
          }
          children1Image={
            <img
              src="https://cdn-sekolah.annibuku.com/20229073/6.jpg"
              className="opacity-50 brightness-80 w-full h-110 max-md:h-90 object-cover mask-[linear-gradient(to_bottom,black_60%,transparent_100%)]"
              alt=""
            />
          }
        />
      </section>
      <main className="w-full flex flex-col justify-center items-center p-10 max-md:p-5 gap-5 bg-[#2D4B3E]">
        <section className="mt-5 w-full max-md:mt-4 gap-5">
          <Typography Header="Main Content" title="Konten Utama" />
          <div className="grid grid-cols-3 max-md:grid-cols-1 gap-3 justify-center w-full">
            {MainItemCardsContent.map((value, i) => (
              <Link to={value.path} key={i}>
                <CardsContent
                  Title={value.header}
                  description={value.description}
                />
              </Link>
            ))}
          </div>
        </section>
        <section className="w-full gap-5 mt-2 flex flex-wrap">
          <section className="w-auto p-4 max-md:p-0">
            <Typography Header="About IPM" title="tentang IPM" />
            <section className="w-full flex flex-wrap">
              <div className="w-150 max-md:w-full h-auto shadow-md border-2 rounded-md flex justify-center items-center p-4 gap-5 bg-white max-md:p-2 max-md:gap-3">
                <Cardsexplanation
                  Header="Apa itu IPM?"
                  title=" Ikatan Pelajar Muhammadiyah (IPM) adalah organisasi otonom
                    Muhammadiyah, gerakan Islam, dakwah amar ma'ruf nahi munkar
                    di kalangan pelajar, berakidah Islam dan bersumber pada
                    Al-Qur'an dan As-Sunnah. Berdiri pada 18 Juli 1961 di
                    Yogyakarta, IPM berfokus pada pembinaan kader, dakwah
                    pelajar, serta pengembangan potensi intelektual, spiritual,
                    dan sosial."
                  image="https://pimpinan-cabang-ikatan-pelajar-muhammadiyah-bandung-selatan.yolasite.com/ws/media-library/386e5d5a5d4f4759ad5c76b102816271/204-logo-ipm.jpg"
                />
              </div>
            </section>
          </section>
          <section className="w-197 max-md:w-full text-white p-4 max-md:p-1 justify-center flex flex-col items-center">
            <div className="w-180 max-md:w-full">
              <Accordition />
            </div>
          </section>
        </section>
      </main>
    </>
  );
};

export default Home;
