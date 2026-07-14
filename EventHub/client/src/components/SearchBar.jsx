const SearchBar = ({ value, onChange }) => {
  return (
    <input
      type="text"
      placeholder="Search events..."
      value={value}
      onChange={onChange}
      className="w-full rounded-xl bg-[#111827] border border-white/10 px-5 py-4 outline-none focus:border-indigo-500"
    />
  );
};

export default SearchBar;