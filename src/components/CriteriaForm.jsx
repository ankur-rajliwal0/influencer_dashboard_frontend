const CriteriaForm = ({ criteria, setCriteria }) => {

    const handleChange = (e) => {
        setCriteria({
            ...criteria,
            [e.target.name]: e.target.value
        });
    };


    return (
        <div className="bg-white shadow-md rounded-xl p-6 mt-6">

            <h2 className="text-2xl font-bold mb-5">
                Search Criteria
            </h2>


            <div className="grid md:grid-cols-2 gap-4">


                {/* Language */}

                <div>
                    <label className="block mb-2 font-medium">
                        Language
                    </label>

                    <select
                        name="language"
                        value={criteria.language}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    >
                        <option value="">
                            Select Language
                        </option>

                        <option value="English">
                            English
                        </option>

                        <option value="Hindi">
                            Hindi
                        </option>

                        <option value="Both">
                            Hindi + English
                        </option>

                    </select>
                </div>



                {/* Orientation */}

                <div>
                    <label className="block mb-2 font-medium">
                        Orientation
                    </label>

                    <select
                        name="orientation"
                        value={criteria.orientation}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    >

                        <option value="">
                            Select Orientation
                        </option>

                        <option value="Pro Government">
                            Pro Government
                        </option>

                        <option value="Neutral">
                            Neutral
                        </option>

                    </select>

                </div>




                {/* Niche */}

                <div>

                    <label className="block mb-2 font-medium">
                        Content Niche
                    </label>


                    <input
                        type="text"
                        name="niche"
                        value={criteria.niche}
                        onChange={handleChange}
                        placeholder="Example: Government Schemes"
                        className="w-full border rounded-lg p-3"
                    />

                </div>




                {/* Keywords */}

                <div>

                    <label className="block mb-2 font-medium">
                        Keywords
                    </label>


                    <input
                        type="text"
                        name="keywords"
                        value={criteria.keywords}
                        onChange={handleChange}
                        placeholder="PM,Yojana,Digital India"
                        className="w-full border rounded-lg p-3"
                    />

                </div>


            </div>


        </div>
    );
};


export default CriteriaForm;