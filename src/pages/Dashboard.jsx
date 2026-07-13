import { useState } from "react";

import Navbar from "../components/Navbar";
import CriteriaForm from "../components/CriteriaForm";
import UploadForm from "../components/UploadForm";
import SummaryCards from "../components/SummaryCards";
import ResultsTable from "../components/ResultsTable";

const Dashboard = () => {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    const [criteria, setCriteria] = useState({
        language: "",
        orientation: "",
        niche: "",
        keywords: "",
    });

    const [filter, setFilter] = useState("All");
    const [sortBy, setSortBy] = useState("");

    // Filter & Sort Logic
    let filteredResults = [...results];

    if (filter !== "All") {
        filteredResults = filteredResults.filter(
            (item) => item.status === filter
        );
    }

    if (sortBy === "followers") {
        filteredResults.sort((a, b) => b.Followers - a.Followers);
    }

    if (sortBy === "score") {
        filteredResults.sort((a, b) => b.score - a.score);
    }

    if (sortBy === "platform") {
        filteredResults.sort((a, b) =>
            a.Platform.localeCompare(b.Platform)
        );
    }

    return (
        <div className="max-w-7xl mx-auto p-6">

            <Navbar />

            <CriteriaForm
                criteria={criteria}
                setCriteria={setCriteria}
            />

            <UploadForm
                setResults={setResults}
                setLoading={setLoading}
                criteria={criteria}
            />

            {/* Filter & Sort */}

            <div className="flex gap-4 my-6">

                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="border rounded-lg p-2"
                >
                    <option value="All">All</option>
                    <option value="Matched">Matched</option>
                    <option value="Rejected">Rejected</option>
                </select>

                <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="border rounded-lg p-2"
                >
                    <option value="">Sort By</option>
                    <option value="followers">Followers</option>
                    <option value="score">Score</option>
                    <option value="platform">Platform</option>
                </select>

            </div>

            <SummaryCards results={filteredResults} />

            <ResultsTable results={filteredResults} />

        </div>
    );
};

export default Dashboard;