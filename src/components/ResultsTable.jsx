const ResultsTable = ({ results }) => {
  if (results.length === 0) {
    return (
      <div className="mt-10 text-center text-gray-500 text-lg">
        No Data Found
      </div>
    );
  }

  return (
    <div className="mt-10 overflow-x-auto">

      <table className="w-full border border-gray-300">

        <thead className="bg-blue-600 text-white">

          <tr>

            <th className="p-3">Name</th>

            <th className="p-3">Platform</th>

            <th className="p-3">Followers</th>

            <th className="p-3">Language</th>

            <th className="p-3">Score</th>

            <th className="p-3">Status</th>

          </tr>

        </thead>

        <tbody>

          {results.map((item, index) => (

            <tr
              key={index}
              className="text-center border-b hover:bg-gray-100"
            >

              <td className="p-3">{item.Name}</td>

              <td className="p-3">{item.Platform}</td>

              <td className="p-3">{item.Followers}</td>

              <td className="p-3">{item.language}</td>

              <td className="p-3 font-bold">{item.score}</td>

              <td
                className={`p-3 font-semibold ${
                  item.status === "Matched"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {item.status}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
};

export default ResultsTable;