import { Emotions, Mentions, TagsBox, GenderBox, AgeBox, Countries, City, Writer, TrendingHashtags, WordCloudComponent, SourceBox } from "../../components/Dashboard";
import { useState } from "react";
const Analysis = () => {

    const [filters, setFilters] = useState({
        started_at: "",
        finished_at: "",
        sources: [],
        sentiment: [],
        tags: [],
        author_score_min: 0,
        author_score_max: 0,
        sort: ""
    });

    return (
        <div className="p-[20px] xs:p-[8px]">
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-5 mb-[20px]">
                <div className="col-span-1 bg-white rounded-xl ">
                    <Emotions />
                </div>
                <div className="col-span-1 bg-white rounded-xl ">
                    <Mentions />
                </div>
            </div>
            <div className="grid grid-cols-6 e1440:grid-cols-1 gap-5 mb-[20px]">
                <div className="col-span-2 bg-white rounded-xl">
                    <AgeBox />
                </div>
                <div className="col-span-2 bg-white rounded-xl">
                    <TagsBox />
                </div>
                <div className="col-span-2 bg-white rounded-xl">
                    <SourceBox />
                </div>
                {/* <div className="col-span-1 bg-white rounded-xl">
            <GenderBox/>
            </div>
            <div className="col-span-1 bg-white rounded-xl">
            <AgeBox/>
            </div>  */}
            </div>
            <div className="grid grid-cols-1 gap-5 mb-[20px]">
                {/* <div className="col-span-1 bg-white rounded-xl">
            <Countries/>
            </div> */}
            </div>
            <div className="grid grid-cols-1 gap-5 mb-[20px]">

                <div className="col-span-1 bg-white rounded-xl">
                    <Writer />
                </div>
            </div>
            <div className="grid grid-cols-1 gap-5 mb-[20px]">
                <div className="col-span-1 bg-white rounded-xl">
                    <TrendingHashtags />
                </div>
            </div>
            <div className="grid grid-cols-1 gap-5 mb-[20px]">
                <div className="col-span-1 bg-white rounded-xl">
                    <WordCloudComponent />
                </div>
            </div>
        </div>
    )
}

export default Analysis;