function CategoryFilter(props) {
  var categories = props.categories;
  var selected = props.selected;
  var onChange = props.onChange;

  return (
    <div className="flex flex-wrap justify-center gap-3 mb-6">
      <button
        onClick={function () {
          onChange("All");
        }}
        className={`px-4 py-2 rounded ${
          selected === "All"
            ? "bg-blue-600 text-red-500"
            : "bg-gray-300"
        }`}
      >
        All
      </button>

      {categories.map(function (category) {
        return (
          <button
            key={category}
            onClick={function () {
              onChange(category);
            }}
            className={`px-4 py-2 rounded capitalize ${
              selected === category
                ? "bg-blue-600 text-red-500"
                : "bg-gray-300"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}

export default CategoryFilter;
