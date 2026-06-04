export default function Dashboard() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Restaurant ERP Dashboard</h1>

      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="bg-green-200 p-4 rounded">Total Orders</div>
        <div className="bg-blue-200 p-4 rounded">Revenue</div>
        <div className="bg-yellow-200 p-4 rounded">Menu Items</div>
      </div>
    </div>
  );
}