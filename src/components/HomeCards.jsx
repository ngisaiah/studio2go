import Cards from "./Cards"

const HomeCards = () => {
  return (
    <section class="py-4">
      <div class="container-xl lg:container m-auto">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-lg">
          <Cards>
            <h2 class="text-2xl font-bold">For Musicians</h2>
            <p class="mt-2 mb-4">
              Browse our studios and elevate your career today
            </p>
            <a
              href="/jobs.html"
              class="inline-block bg-black text-white rounded-lg px-4 py-2 hover:bg-gray-700"
            >
              Browse Studios
            </a>
          </Cards>
          <Cards>
            <h2 class="text-2xl font-bold">For Engineers</h2>
            <p class="mt-2 mb-4">
              List your studio to and connect with musicians
            </p>
            <a
              href="/add-job.html"
              class="inline-block bg-indigo-500 text-white rounded-lg px-4 py-2 hover:bg-indigo-600"
            >
              Add Studio
            </a>
          </Cards>
        </div>
      </div>
    </section>
  )
}

export default HomeCards