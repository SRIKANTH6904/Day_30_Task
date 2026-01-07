const Button = ({ value }) => {
  return (
    <div className="flex justify-center items-center ">
      <button
        onClick={value}
        className=" bg-blue-600 text-white px-4 py-2 mt-10 rounded-lg  hover:bg-blue-700 transition duration-300">
        Click Me
      </button>
    </div>
  );
};

export default Button;
