import { useReducer, useState } from "react";

const initialState = { name: "", lastName: "", birthYear: "" };

function reducer(state, action) {
  switch (action.type) {
    case "SET_NAME":
      return { ...state, name: action.payload };
    case "SET_LASTNAME":
      return { ...state, lastName: action.payload };
    case "SET_YEAR":
      return { ...state, birthYear: action.payload };
    default:
      return state;
  }
}

const UserProfileComponent = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [inputs, setInputs] = useState({
    name: "",
    lastName: "",
    birthYear: "",
  });

  return (
    <div>
      <h3>Registration Form</h3>

      <input
        placeholder="Ім'я"
        value={inputs.name}
        onChange={(e) => setInputs({ ...inputs, name: e.target.value })}
      />
      <button
        onClick={() => dispatch({ type: "SET_NAME", payload: inputs.name })}
      >
        Name
      </button>
      <br />

      <input
        placeholder="Прізвище"
        value={inputs.lastName}
        onChange={(e) => setInputs({ ...inputs, lastName: e.target.value })}
      />
      <button
        onClick={() =>
          dispatch({ type: "SET_LASTNAME", payload: inputs.lastName })
        }
      >
        LastName
      </button>
      <br />

      <input
        placeholder="Рік"
        value={inputs.birthYear}
        onChange={(e) => setInputs({ ...inputs, birthYear: e.target.value })}
      />
      <button
        onClick={() =>
          dispatch({ type: "SET_YEAR", payload: inputs.birthYear })
        }
      >
        BirthYear
      </button>

      <div style={{ marginTop: "15px", borderTop: "1px dashed #aaa" }}>
        <h4>
          Hello {state.name} {state.lastName}
        </h4>
        <p>BirthYear: {state.birthYear}</p>
      </div>
    </div>
  );
};

export default UserProfileComponent;
