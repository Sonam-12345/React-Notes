import { use } from "react";

const DetailsCard = ({ user, deleteData }) => {
  return (
    <div>
      <div className="card" style={{ border: "1px solid grey", margin: "5px" }}>
        <div className="card-header">
          <h5 className="card-title">{user.name}</h5>
        </div>
        <div className="card-body">
          <p className="card-text">Age:{user.age}</p>
          <p className="card-text">City:{user.city}</p>
          <p className="card-text">Emial:{user.email}</p>
          <p className="card-text">Is Active {user.isActive}</p>
          <p className="card-text">Role:{user.role}</p>
          <button
            className="btn btn-danger"
            onClick={() => deleteData(user.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetailsCard;
