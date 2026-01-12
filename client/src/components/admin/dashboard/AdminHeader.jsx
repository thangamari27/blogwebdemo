import { Plus } from "lucide-react"

function AdminHeader({handleAddNew, showForm}) {
  return (
    <div className="flex justify-between items-center mb-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          Admin Dashboard
        </h1>
        <p className="text-gray-600 mt-1">
          Manage your recipe collection
        </p>
      </div>
      {!showForm && (
            <button
              onClick={handleAddNew}
              className="flex items-center gap-2 px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
            >
              <Plus className="w-5 h-5" />
              Add New Recipe
            </button>
          )}
    </div>
  )
}

export default AdminHeader