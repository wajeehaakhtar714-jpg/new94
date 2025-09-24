export default function About() {
  return (
    <div className="text-center p-6">
      <h2 className="text-3xl font-bold mb-8">About Page</h2>

      <div className="relative flex flex-wrap justify-center items-center gap-4">

        {/* Left Big Image */}
        <div className="w-full md:w-1/3 order-1">
          <img src="/about1.jpg" alt="about1.jpg" className="w-full h-80 object-cover rounded shadow"/>
          <p className="mt-2 text-sm text-gray-700"></p>
        </div>

        {/* Right Big Image */}
        <div className="w-full md:w-1/3 order-2 md:order-3 md:ml-auto">
          <img src="/about2.jpg" alt="about2.jpg" className="w-full h-80 object-cover rounded shadow"/>
          <p className="mt-2 text-sm text-gray-700"></p>
        </div>

        {/* Top Middle Small Image */}
        <div className="w-1/2 md:w-1/6 order-3 md:order-2">
          <img src="/about3.jpg" alt="about3.jpg" className="w-full h-36 object-cover rounded shadow"/>
          <p className="mt-2 text-sm text-gray-700"></p>
        </div>

        {/* Bottom Middle Small Image */}
        <div className="w-1/2 md:w-1/6 order-4 md:order-4">
          <img src="/about4.jpg" alt="about4.jpg" className="w-full h-36 object-cover rounded shadow"/>
          <p className="mt-2 text-sm text-gray-700">this is about page</p>
        </div>

      </div>
    </div>
  )
}
