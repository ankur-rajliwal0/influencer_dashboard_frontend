import { useState } from "react";
import api from "../services/api";

const UploadForm = ({ setResults, setLoading, criteria }) => {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      // File
      formData.append("file", file);

      // Criteria
      formData.append("criteria", JSON.stringify(criteria));

      const response = await api.post("/upload", formData);

      setResults(response.data);

      alert("Analysis Completed");
    } catch (error) {
      console.log(error);
      alert("Upload Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mt-6">
      <h2 className="text-2xl font-bold mb-5">
        Upload CSV / Excel
      </h2>

      <input
        type="file"
        accept=".csv,.xlsx,.xls"
        onChange={(e) => setFile(e.target.files[0])}
        className="w-full border rounded-lg p-3"
      />

      <button
        onClick={handleUpload}
        className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
      >
        Analyze Influencers
      </button>
    </div>
  );
};

export default UploadForm;