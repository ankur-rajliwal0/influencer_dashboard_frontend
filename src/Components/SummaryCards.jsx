const SummaryCards = ({ results }) => {
  const total = results.length;

  const matched = results.filter(
    (item) => item.status === "Matched"
  ).length;

  const rejected = results.filter(
    (item) => item.status === "Rejected"
  ).length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 my-6">

      <div className="bg-blue-600 text-white rounded-xl p-6 shadow">
        <h2 className="text-lg font-semibold">Total Influencers</h2>
        <p className="text-3xl font-bold mt-2">{total}</p>
      </div>

      <div className="bg-green-600 text-white rounded-xl p-6 shadow">
        <h2 className="text-lg font-semibold">Matched</h2>
        <p className="text-3xl font-bold mt-2">{matched}</p>
      </div>

      <div className="bg-red-600 text-white rounded-xl p-6 shadow">
        <h2 className="text-lg font-semibold">Rejected</h2>
        <p className="text-3xl font-bold mt-2">{rejected}</p>
      </div>

    </div>
  );
};

export default SummaryCards;