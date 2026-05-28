export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow max-w-md w-full">
        <h1 className="text-2xl font-bold mb-6">Check-in du jour</h1>
        
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Ton prénom</label>
            <input type="text" className="w-full border rounded-lg p-2" placeholder="Leo" />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Comment tu te sens ? (1-10)</label>
            <input type="number" min={1} max={10} className="w-full border rounded-lg p-2" />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">T'as fait quoi aujourd'hui ?</label>
            <textarea className="w-full border rounded-lg p-2" rows={3} placeholder="Entraînement, nutrition..." />
          </div>
          
          <button type="submit" className="w-full bg-black text-white py-2 rounded-lg font-medium">
            Envoyer
          </button>
        </form>
      </div>
    </div>
  )
}
