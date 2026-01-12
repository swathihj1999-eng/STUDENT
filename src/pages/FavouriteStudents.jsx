import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function FavouriteStudents() {
  const { favourites, removeFromFavourite } =
    useContext(StudentContext);

  return (
    <div className="container">
      <h2>Favourite Students</h2>

      {favourites.length === 0 ? (
        <p>No favourite students added yet.</p>
      ) : (
        favourites.map((student) => (
          <div key={student.id} className="card">
            <p>
              <strong>ID:</strong> {student.id}
            </p>
            <p>
              <strong>Name:</strong> {student.name}
            </p>

            <button
              className="remove"
              onClick={() => removeFromFavourite(student.id)}
            >
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default FavouriteStudents;
