const MediaEscolar = (media: number | null) => {
  const calculado = media !== null;

  return (
    <div>
      {calculado && (
        <Text>{media >= 6 ? "Aprovado" : "Reprovado"}</Text>
      )}
    </div>
  );
};