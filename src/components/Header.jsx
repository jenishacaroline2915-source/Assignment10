const Header = ({ setFilter }) => {
  return (
    <header className="bg-violet-500 text-white p-4 flex flex-col md:flex-row justify-between items-center">
      <h1 className="text-2xl font-bold">🛒 SJ Shopsy</h1>

      <select
        className="mt-2 md:mt-0 text-black p-2 rounded"
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothing">Clothing</option>
        <option value="Books">Books</option>
      </select>
    </header>
  );
};

export default Header;