interface ISelect {
  setStateSelect: (value: string) => void;
}
export const SelectComponent = ({ setStateSelect }: ISelect) => {
  const dataSelect = [
    {
      value: "PriceMin",
      name: "Precio mayor menor",
    },
    {
      value: "PriceMaj",
      name: "Precio menor Mayor",
    },
    {
      value: "RatingMin",
      name: "Rating mayor menor",
    },
    {
      value: "RatingMaj",
      name: "Rating mayor menor",
    },
  ];
  return (
    <select
      onChange={(e) => {
        setStateSelect(e.target.value);
      }}
      id="selectoption"
    >
      {dataSelect.map((item, index) => {
        return (
          <option key={index} value={item.value}>
            {item.name}
          </option>
        );
      })}
    </select>
  );
};
