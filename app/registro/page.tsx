"use client";

export default function Registro() {
  return (
    <div className="registro-container flex justify-center items-center bg-gray-100 min-h-screen">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">
          Sign Up
        </h2>

        <form>
          <div className="grid gap-4">
            <div className="flex gap-4">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                required
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                required
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <input
              type="text"
              name="userName"
              placeholder="Username"
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <div className="flex gap-4">
              <input
                type="password"
                name="password"
                placeholder="Password"
                required
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                required
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center gap-2 mb-2">
              <input type="checkbox" className="h-4 w-4 text-blue-500" />
              <span className="text-gray-700 text-sm">
                I agree to the Terms and Conditions
              </span>
            </div>

            <p className="mt-2 text-center text-sm text-gray-500">
              By clicking <span className="text-blue-500">Register</span>, you
              agree to the{" "}
              <span className="text-blue-500">Terms and Conditions</span>.
            </p>

            <div className="flex flex-col gap-3 mt-4">
              <button
                type="submit"
                className="w-full bg-blue-500 text-white rounded-lg py-2 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Register
              </button>
              <button
                type="button"
                className="w-full bg-green-500 text-white rounded-lg py-2 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                Sign In
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
