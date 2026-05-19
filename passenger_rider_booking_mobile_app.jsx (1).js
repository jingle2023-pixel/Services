export default function PassengerRiderBookingApp() {
  const services = [
    {
      title: 'Ride Booking',
      description: 'Book motorcycles, taxis, or private cars instantly.',
      icon: '🚕',
    },
    {
      title: 'Parcel Delivery',
      description: 'Fast and secure delivery service for your packages.',
      icon: '📦',
    },
    {
      title: 'Food Delivery',
      description: 'Order food from your favorite restaurants nearby.',
      icon: '🍔',
    },
    {
      title: 'Scheduled Trips',
      description: 'Plan future rides and recurring transport services.',
      icon: '🗓️',
    },
  ];

  const riders = [
    {
      name: 'Mark D.',
      vehicle: 'Toyota Vios',
      rating: '4.9',
      eta: '3 mins away',
    },
    {
      name: 'Jane R.',
      vehicle: 'Honda Click 125',
      rating: '4.8',
      eta: '5 mins away',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-4 max-w-xl">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Passenger & Rider Booking App
            </h1>
            <p className="text-lg text-slate-600">
              A modern mobile booking platform for transportation, deliveries,
              and on-demand services.
            </p>

            <div className="flex gap-4 flex-wrap">
              <button className="bg-black text-white px-6 py-3 rounded-2xl text-lg hover:scale-105 transition">
                Book a Ride
              </button>

              <button className="border border-slate-300 px-6 py-3 rounded-2xl text-lg hover:bg-slate-100 transition">
                Become a Rider
              </button>
            </div>
          </div>

          <div className="bg-slate-900 text-white rounded-3xl p-6 w-full md:w-[350px] shadow-2xl">
            <h2 className="text-2xl font-semibold mb-4">Quick Booking</h2>

            <div className="space-y-4">
              <input
                className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700"
                placeholder="Pickup Location"
              />

              <input
                className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700"
                placeholder="Drop-off Location"
              />

              <select className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700">
                <option>Choose Service</option>
                <option>Taxi</option>
                <option>Motorcycle</option>
                <option>Delivery</option>
              </select>

              <button className="w-full bg-emerald-500 hover:bg-emerald-600 transition p-3 rounded-xl text-lg font-semibold">
                Confirm Booking
              </button>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-6">Services</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-semibold mb-2">
                  {service.title}
                </h3>
                <p className="text-slate-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl shadow-xl p-6">
            <h2 className="text-3xl font-bold mb-6">Available Riders</h2>

            <div className="space-y-4">
              {riders.map((rider, index) => (
                <div
                  key={index}
                  className="border border-slate-200 rounded-2xl p-4 flex items-center justify-between"
                >
                  <div>
                    <h3 className="text-xl font-semibold">{rider.name}</h3>
                    <p className="text-slate-600">{rider.vehicle}</p>
                  </div>

                  <div className="text-right">
                    <p className="font-bold">⭐ {rider.rating}</p>
                    <p className="text-slate-500">{rider.eta}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-500 to-green-700 rounded-3xl shadow-xl p-6 text-white">
            <h2 className="text-3xl font-bold mb-4">Core Features</h2>

            <ul className="space-y-4 text-lg">
              <li>✅ Live GPS tracking</li>
              <li>✅ Rider and passenger accounts</li>
              <li>✅ In-app messaging</li>
              <li>✅ Secure payment integration</li>
              <li>✅ Ratings and reviews</li>
              <li>✅ Booking history</li>
              <li>✅ Push notifications</li>
              <li>✅ Admin management dashboard</li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10">
          <h2 className="text-3xl font-bold mb-6">Recommended Tech Stack</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border rounded-2xl p-5">
              <h3 className="text-2xl font-semibold mb-3">Mobile App</h3>
              <ul className="space-y-2 text-slate-600">
                <li>• React Native / Expo</li>
                <li>• Google Maps API</li>
                <li>• Firebase Authentication</li>
                <li>• Push Notifications</li>
              </ul>
            </div>

            <div className="border rounded-2xl p-5">
              <h3 className="text-2xl font-semibold mb-3">Backend</h3>
              <ul className="space-y-2 text-slate-600">
                <li>• Node.js + Express</li>
                <li>• MongoDB / PostgreSQL</li>
                <li>• JWT Authentication</li>
                <li>• Socket.IO for real-time tracking</li>
              </ul>
            </div>

            <div className="border rounded-2xl p-5">
              <h3 className="text-2xl font-semibold mb-3">Payments</h3>
              <ul className="space-y-2 text-slate-600">
                <li>• Stripe</li>
                <li>• PayPal</li>
                <li>• GCash Integration</li>
                <li>• Maya / PayMongo</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 text-white rounded-3xl p-8 text-center shadow-xl">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Launch Your Booking Platform
          </h2>

          <p className="text-slate-300 text-lg mb-6">
            This prototype can be expanded into a complete mobile application
            for Android and iOS.
          </p>

          <button className="bg-emerald-500 hover:bg-emerald-600 transition px-8 py-4 rounded-2xl text-xl font-semibold">
            Start Development
          </button>
        </div>
      </div>
    </div>
  );
}
