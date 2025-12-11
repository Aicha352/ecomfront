

export default function ListeCategories({ categories, onEdit, onDelete }) {
  if (!Array.isArray(categories) || categories.length === 0) {
    return <p>Aucune catégorie disponible</p>;
  }

  return (
    <table className="border w-full">
      <thead>
        <tr className="bg-gray-100">
          <th className="border p-2">ID</th>
          <th className="border p-2">Nom</th>
          <th className="border p-2">Description</th>
          <th className="border p-2">Actif</th>
          <th className="border p-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {categories.map((cat) => (
          <tr key={cat.id} className="hover:bg-gray-50">
            <td className="border p-2 text-center">{cat.id}</td>
            <td className="border p-2">{cat.name}</td>
            <td className="border p-2">{cat.description}</td>
            <td className="border p-2 text-center">{cat.is_active ? "✅" : "❌"}</td>
            <td className="border p-2 flex gap-2">
              <button
                className="bg-blue-500 text-white px-2 rounded"
                onClick={() => onEdit(cat)}
              >
                Modifier
              </button>
              <button
                className="bg-red-500 text-white px-2 rounded"
                onClick={() => onDelete(cat.id)}
              >
                Supprimer
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
