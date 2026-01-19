

export default function Home() {
  return (
    <>


     <main className="min-h-screen bg-[#FFF7E6] flex items-center justify-center px-4">
        <div className="max-w-2xl text-center bg-white/80 backdrop-blur-md p-10 rounded-3xl shadow-xl">


          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
            Fast. Fresh.{" "}
            <span className="text-orange-600">GrabGo</span>
          </h1>


          <p className="mt-4 text-lg text-gray-600">
            Your one-stop solution for food, groceries, and daily essentials —
            delivered right to your door.
          </p>




          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-gray-600">
            <div className="p-4 rounded-xl bg-orange-50">
              Fast Delivery
            </div>
            <div className="p-4 rounded-xl bg-orange-50">
              Multiple Services
            </div>
            <div className="p-4 rounded-xl bg-orange-50">
              Secure Payments
            </div>
          </div>

        </div>
      </main>
    </>
  );
}