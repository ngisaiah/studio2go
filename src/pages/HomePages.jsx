import Hero from "../components/Hero"
import HomeCards from "../components/HomeCards"
import JobListings from "../components/JobListings"
import ViewAllJobs from "../components/ViewAllJobs"

const HomePages = () => {
  return (
    <>
        <Hero title='Portable recording at your foot-step' subtitle='Accelerate your creative career' />

        {/* Developers and Employers */}
        <HomeCards />
      
        <JobListings isHome={true} />

        <ViewAllJobs />
    </>
  )
}

export default HomePages
