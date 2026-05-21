export const Login = () => {
  return `
    <section class="min-h-screen flex items-center justify-center bg-gray-100">
      
      <div class="bg-white p-8 rounded-xl shadow-lg w-96">

        <h1 class="text-3xl font-bold text-center mb-6">
          Login
        </h1>

        <form class="flex flex-col gap-4">

          <input
            type="email"
            placeholder="Email"
            class="border p-3 rounded-lg"
          >

          <input
            type="password"
            placeholder="Password"
            class="border p-3 rounded-lg"
          >

          <button
            class="bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition"
          >
            Ingresar
          </button>

        </form>

      </div>

    </section>
  `
}