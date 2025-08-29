import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { listenToBikes } from '../utils/database'; // Adjust path if needed

const ItemDetail = () => {
  const { id } = useParams();
  const [bike, setBike] = useState(null);

  useEffect(() => {
    const unsubscribe = listenToBikes((bikes) => {
      const selectedBike = bikes.find(b => b.id === id);
      setBike(selectedBike);
    });
    return () => unsubscribe();
  }, [id]);

  if (!bike) return <div className="container mt-4">Loading...</div>;

  return (
    <div className="container mt-4">
      <h2>{bike.itemStatus === 'STOLEN' ? <span className="text-danger">STOLEN</span> : ''} {bike.itemName}</h2>
      <p>{bike.itemStatus === 'STOLEN' ? `Stolen ${bike.itemTime} from ${bike.itemLocation}` : ''}</p>
      <img
        src={bike.image_url || '../images/temp.jpg'}
        alt={bike.model}
        className="img-fluid mb-3"
        style={{ maxWidth: '100%', height: 'auto' }}
      />
      <div className="row">
        <div className="col-md-6">
          <p><strong>itemName:</strong> {bike.itemName}</p>
          <p><strong>Model:</strong> {bike.itemType}</p>
          <p><strong>Primary colors:</strong> {bike.itemColor}</p>
        </div>
        <div className="col-md-6">
          <p><strong>Manufacturer:</strong> {bike.itemBrand || 'Unknown'}</p>
          <p><strong>Year:</strong> {bike.itemTime || 'Unknown'}</p>
          <p><strong>Frame Material:</strong> {bike.itemBrand || 'Unknown'}</p>
        </div>
      </div>
      <button className="btn btn-primary mt-3" onClick={() => window.history.back()}>
        Back to List
      </button>
    </div>
  );
};

export default ItemDetail;