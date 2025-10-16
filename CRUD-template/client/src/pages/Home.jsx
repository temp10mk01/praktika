import { useState, useEffect } from "react";
import { getItems } from "../api/api.js";
import ItemCard from "../components/ItemCard.jsx";

function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const data = await getItems();
        setItems(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div id="home">
      <h1>Home Page!</h1>
      {items.length === 0 ? (
        <p>No items found...</p>
      ) : (
        items.map((item) => <ItemCard key={item.id} item={item} />)
      )}
    </div>
  );
}

export default Home;

