import {
  Combobox,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
  Transition,
} from "@headlessui/react";
import { debounce } from "lodash";
import { Fragment, useCallback, useState } from "react";

type Option = {
  id: number;
  name: string;
};

type Props = {
  label?: string;
  options: Option[];
  placeholder: string;
  value?: string;
  onInputChange?: (value: string) => void;
  onSelect?: (option: Option) => void;
  error?: string;
};

export const SearchDropdown = ({
  options,
  placeholder,
  label,
  onInputChange,
  onSelect,
  error,
}: Props) => {
  const [selected, setSelected] = useState<{
    id: number;
    name: string;
  }>(options[1]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debounced = useCallback(
    debounce((value: string) => {
      onInputChange?.(value);
    }, 300),
    []
  );

  return (
    <div>
      {label && <label className="font-medium mb-1">{label}</label>}
      <Combobox
        value={selected}
        onChange={(value: Option) => {
          setSelected(value);
          onSelect?.(value);
        }}
        as="div"
        className="relative"
      >
        <ComboboxInput
          className="w-full  border py-2 px-3 rounded outline-bluebonnet border-gray-300 "
          displayValue={(option: Option) => option?.name}
          onChange={(event) => debounced(event.target.value)}
          placeholder={placeholder}
        />

        {error && <span className="text-red-600 text-xs mt-1">{error}</span>}

        {options && (
          <Transition
            as={Fragment}
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
            afterLeave={() => onInputChange?.("")}
          >
            <ComboboxOptions className="absolute top-14 w-full px-3 py-3 bg-white mb-5  z-40 rounded shadow border-gray-300">
              {options.map((el) => (
                <ComboboxOption
                  key={el.id}
                  value={el}
                  className="px-3 rounded cursor-pointer py-2 hover:bg-gray-100 data-[selected]:bg-gray-100 transition "
                >
                  {el.name}
                </ComboboxOption>
              ))}
            </ComboboxOptions>
          </Transition>
        )}
      </Combobox>
    </div>
  );
};
