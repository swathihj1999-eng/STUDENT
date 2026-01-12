import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

const students = [
  { id: 1, name: "Arun" },
  { id: 2, name: "Bala" },
  { id: 3, name: "Charan" },
  { id: 4, name: "Divya" }
];

function StudentList() {
  const { favourites, addToFavourite } = useContext(StudentContext);

  return (
    <div className="container">
      <h2>Student List</h2>

      {students.map((student) => {
        const isFavourite = favourites.some(
          (fav) => fav.id === student.id
        );

        return (
          <div key={student.id} className="card">
            <p>
              <strong>ID:</strong> {student.id}
            </p>
            <p>
              <strong>Name:</strong> {student.name}
            </p>

            <button
              disabled={isFavourite}
              onClick={() => addToFavourite(student)}
            >
              {isFavourite ? "Added" : "Add to Favourite"}
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default StudentList;
