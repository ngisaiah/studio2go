import banner from '../assets/images/studio2go_banner.jpg'

const Hero = (props) => {
  return (
    <section className="relative h-[45vh] mb-4">
      <img
        className="absolute inset-0 w-full h-full object-cover"
        src={banner}
        alt="Studio2go Banner"
      />
      <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl drop-shadow-lg">
            {props.title}
          </h1>
          <p className="mt-4 text-xl text-white drop-shadow">
            {props.subtitle}
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero