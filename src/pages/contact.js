export const Contact = () => {
  return `
    <section class="min-h-screen bg-gray-100 p-10">

      <h1 class="text-4xl font-bold mb-4">
        Contact
      </h1>

      <form class="flex flex-col gap-4 max-w-md">

        <input
          type="text"
          placeholder="Nombre"
          class="border p-3 rounded-lg"
        >

        <input
          type="email"
          placeholder="Email"
          class="border p-3 rounded-lg"
        >

        <textarea
          placeholder="Mensaje"
          class="border p-3 rounded-lg"
        ></textarea>

        <button
          class="bg-green-500 text-white p-3 rounded-lg"
        >
          Enviar
        </button>

      </form>

    </section>
  `
}