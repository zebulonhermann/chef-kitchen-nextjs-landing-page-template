"use client"
import Image from "next/image"
import Link from "next/link"

const Hero = () => {
  return (
    <section id="home-section" className="bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/95 to-black"></div>
      <div className="container xl:pt-7 pt-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          <div className="lg:col-span-6">
            <h1 className="font-light mb-6 text-white lg:text-start text-center tracking-tight">
              Elevated Dining at Chef's Kitchen
            </h1>
            <p className="text-neutral-400 text-lg font-light mb-10 lg:text-start text-center leading-relaxed">
              Indulge in an elegant culinary journey, crafted with locally sourced ingredients and world-class flavors —
              served fresh, every day.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 items-center justify-center lg:justify-start">
              <Link href="/#menu">
                <button className="text-lg font-light rounded-sm text-black py-4 px-10 bg-[#c4a574] hover:bg-[#d4b584] border border-[#c4a574] hover:cursor-pointer transition ease-in-out duration-300">
                  View Menu
                </button>
              </Link>
              <Link href="/#reserve">
                <button className="text-lg border border-[#c4a574] rounded-sm font-light py-4 px-10 text-[#c4a574] hover:text-black hover:bg-[#c4a574] hover:cursor-pointer transition ease-in-out duration-300">
                  Reserve a Table
                </button>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 flex justify-center relative">
            <div className="flex bg-neutral-900 border border-neutral-800 p-4 gap-5 items-center bottom-10 left-10 rounded-sm absolute z-20">
              <Image src={"/images/hero/pizza.webp"} alt="pizza-image" width={68} height={68} className="rounded-sm" />
              <p className="text-base font-light text-white">
                Over 50+ <br /> signature dishes
              </p>
            </div>
            <div className="relative">
              <Image
                src="/images/hero/banner-image.webp"
                alt="nothing"
                width={1000}
                height={805}
                className="opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
