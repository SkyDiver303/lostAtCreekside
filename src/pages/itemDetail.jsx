import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { listenToItems } from '../utils/database';

const ItemDetail = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    const unsubscribe = listenToItems((items) => {
      const selectedBike = items.find(b => b.id === id);
      setItem(selectedBike);
    });
    return () => unsubscribe();
  }, [id]);

  if (!item) return <div className="container mt-4">Loading...</div>;

  return (
    <div className="container mt-4">
      <h2>{item.itemName}</h2>
      <img
        src={item.image_url || '../images/noItem.png'}
        alt={item.model}
        className="img-fluid mb-3"
        style={{ maxWidth: '100%', height: 'auto' }}
      />
      <div className="row">
        <div className="col-md-6">
          <p><strong>itemName:</strong> {item.itemName}</p>
          <p><strong>item type:</strong> {item.itemType}</p>
          <p><strong>item colors:</strong> {item.itemColor}</p>
        </div>
        <div className="col-md-6">
          <p><strong>item brand:</strong> {item.itemBrand || 'Unknown'}</p>
          <p><strong>Year:</strong> {item.itemTime}</p>
        </div>
      </div>
      <button className="btn btn-primary mt-3" onClick={() => window.history.back()}>
        Back to List
      </button>
      <br></br>
      <br></br>
    </div>
  );
};

export default ItemDetail;