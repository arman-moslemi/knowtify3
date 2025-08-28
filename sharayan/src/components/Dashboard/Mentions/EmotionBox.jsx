

const EmotionBox = ({ setFilters, filters }) => {
    const selected = filters?.sentiment ?? [];

    const toggleSource = (key) => {
        setFilters((prev) => {
            const cur = prev.sentiment ?? [];
            const next = cur.includes(key)
                ? cur.filter((s) => s !== key)
                : [...cur, key];
            return { ...prev, sentiment: next };
        });
    };

    return (
        <>
            <div className="grid grid-cols-3 gap-3 b1115:ml-8 md:flex md:flex-wrap md:mt-5">
                <div className="col-span-1 flex items-center">
                    <div className="flex items-center space-x-2">
                        <input
                            type="checkbox"
                            id="checkbox1"
                            checked={selected.includes(1)}
                            onChange={() => toggleSource(1)}
                            className="ml-2 h-5 w-5 text-black border-midGray rounded focus:ring-2 focus:ring-blue-500"
                        />
                        <label htmlFor="checkbox1" className="flex items-center">

                            <span className="text-[#6eab61] mr-2 font-IRANYekanBold text-sm">
                                مثبت
                            </span>
                        </label>
                    </div>
                </div>
                <div className="col-span-1 flex items-center">
                    <div className="flex items-center space-x-2">
                        <input
                            type="checkbox"
                            checked={selected.includes(0)}
                            onChange={() => toggleSource(0)} id="checkbox1"
                            className="ml-2 h-5 w-5 text-black border-midGray rounded focus:ring-2 focus:ring-blue-500"
                        />
                        <label htmlFor="checkbox1" className="flex items-center">

                            <span className="text-black mr-2 font-IRANYekanBold text-sm">
                                خنثی
                            </span>
                        </label>
                    </div>
                </div>
                <div className="col-span-1 flex items-center">
                    <div className="flex items-center space-x-2">
                        <input
                            type="checkbox"
                            checked={selected.includes(-1)}
                            onChange={() => toggleSource(-1)} id="checkbox1"
                            className="ml-2 h-5 w-5 text-black border-midGray rounded focus:ring-2 focus:ring-blue-500"
                        />
                        <label htmlFor="checkbox1" className="flex items-center">

                            <span className="text-[#ff0012] mr-2 font-IRANYekanBold text-sm">
                                منفی
                            </span>
                        </label>
                    </div>
                </div>
            </div>

        </>
    )
}

export default EmotionBox;