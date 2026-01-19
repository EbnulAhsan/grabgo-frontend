const Button = (props: { label: string; onClick: () => void }) => {
  return (
    <button
      onClick={props.onClick}
      className="w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition"
    >
      {props.label}
    </button>
  );
};

export default Button;
