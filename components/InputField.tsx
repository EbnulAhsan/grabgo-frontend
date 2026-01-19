const InputField = (props: {
  label: string;
  type?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) => {
  return (
    <div className="mb-4">
      <label className="block text-sm mb-1">{props.label}</label>
      <input
        type={props.type || 'text'}
        onChange={props.onChange}
        className="w-full border rounded-lg px-3 py-2"
      />
    </div>
  );
};

export default InputField;
