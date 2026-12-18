function Etoiles({ note }) {
  // Pourcentage d'étoiles à colorer (ex : 4.8 / 5 = 96 %)
  const pourcentage = (note / 5) * 100;

  return (
    <span className="etoiles" role="img" aria-label={`Note : ${note} sur 5`}>
      <span className="etoiles-fond" aria-hidden="true">
        ★★★★★
      </span>
      <span
        className="etoiles-remplies"
        style={{ width: `${pourcentage}%` }}
        aria-hidden="true"
      >
        ★★★★★
      </span>
    </span>
  );
}

export default Etoiles;
