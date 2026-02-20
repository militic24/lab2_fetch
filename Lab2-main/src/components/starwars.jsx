import { useFetch } from "../hooks/useFetch";
import { useCounter } from "../hooks/useCounter";

export const StarWars = () => {

  const { counter, increment, decrement, reset } = useCounter(1);

  const { data, isLoading, hasError } = useFetch(
    `https://swapi.dev/api/people/${counter}/`
  );

  return (
    <div style={styles.container}>

      <h1 style={styles.title}>Star Wars Characters</h1>

      {isLoading && <p>Loading...</p>}

      {hasError && <p style={{ color: "red" }}>Character not found</p>}

      {!isLoading && data && (
        <div style={styles.card}>
          <h2>{data.name}</h2>
          <p><strong>Height:</strong> {data.height}</p>
          <p><strong>Mass:</strong> {data.mass}</p>
          <p><strong>Hair Color:</strong> {data.hair_color}</p>
          <p><strong>Birth Year:</strong> {data.birth_year}</p>
        </div>
      )}

      <div style={styles.buttons}>
        <button 
          onClick={decrement}
          disabled={counter <= 1}
        >
          Previous
        </button>

        <button 
          onClick={increment}
          disabled={counter >= 83}
        >
          Next
        </button>

        <button onClick={reset}>
          Reset
        </button>
      </div>

    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
  },

  title: {
    marginBottom: "20px",
  },

  card: {
    width: "350px",
    margin: "30px auto",
    padding: "25px",
    borderRadius: "20px",
    background: "linear-gradient(145deg, #0f2027, #203a43, #2c5364)",
    color: "white",
    boxShadow: "0 0 25px rgba(0, 200, 255, 0.5)",
    transition: "transform 0.3s ease",
  },

  buttons: {
    marginTop: "20px",
  },
};