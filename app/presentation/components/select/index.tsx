import { dataSelect } from "@/app/constants";

interface ISelect {
  setStateSelect: (value: string) => void;
}
export const SelectComponent = ({ setStateSelect }: ISelect) => {
  return (
    <select
      defaultValue=""
      onChange={(e) => {
        setStateSelect(e.target.value);
      }}
      id="selectoption"
    >
      <option value="" disabled>
        Seleccionar orden
      </option>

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
