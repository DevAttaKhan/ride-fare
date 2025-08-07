import {
  useController,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

type InputFieldProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  placeholder?: string;
  type?: string;
};

const InputField = <T extends FieldValues>({
  name,
  control,
  label,
  placeholder,
  type = "text",
}: InputFieldProps<T>) => {
  const {
    field,
    fieldState: { error },
  } = useController({ name, control });

  return (
    <div className="form-group">
      {label && <label>{label}</label>}
      <input {...field} type={type} placeholder={placeholder} />
      {error && <span className="text-red-600 text-xs">{error.message}</span>}
    </div>
  );
};

export default InputField;
