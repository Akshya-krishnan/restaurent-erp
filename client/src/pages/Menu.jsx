import { useEffect, useState } from "react";
import API from "../services/api";

export default function Menu() {
  const [menu, setMenu] = useState([]);

  const fetchMenu = async () => {
    const res = await API.get("/menu");
    setMenu(res.data);
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold">Menu Items</h2>

      <div className="grid gap-3 mt-4">
        {menu.map((item) => (
          <div key={item._id} className="p-3 border rounded">
            <h3 className="font-bold">{item.name}</h3>
            <p>₹ {item.price}</p>
            <p className="text-sm text-gray-500">{item.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
}