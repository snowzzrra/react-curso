import Card from "./Card"
import { Link } from "react-router-dom"

const HomeCards = () => {
  return (
    <section className="py-4">
        <div className="container-xl lg:container m-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-lg">
            <Card bg="bg-gray-100">
              <h2 className="text-2xl font-bold">Para Desenvolvedores</h2>
              <p className="mt-2 mb-4">
                  Busque entre diversas vagas de emprego para desenvolvedores React
              </p>
              <Link
                to="/jobs"
                className="inline-block bg-black text-white rounded-lg px-4 py-2 hover:bg-gray-700"
              >
                Buscar Vagas
              </Link>
            </Card>
            <Card bg="bg-indigo-100">
              <h2 className="text-2xl font-bold">Para Empregadores</h2>
              <p className="mt-2 mb-4">
                Liste sua vaga para encontrar o desenvolvedor perfeito para o cargo
              </p>
              <Link
                to="/add-job"
                className="inline-block bg-indigo-500 text-white rounded-lg px-4 py-2 hover:bg-indigo-600"
              >
                Adicionar Vaga
              </Link>
            </Card>
          </div>
        </div>
      </section>
  )
}

export default HomeCards