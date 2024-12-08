const TableMain = ({titleRow,chek}) => {
    return(
        <div className="w-full h-[700px] border-[0.5px] border-filterGray rounded-[5px]">
            <table className="w-full">
            {
        titleRow?
                <tr className="h-[60px] w-full border-b-[0.5px] border-filterGray">
                    {chek === true ?
                    <>
                    <th className="text-right pr-[17px] text-[15px] font-IRANYekanExtra text-secondColor pt-2">
                       <input className="w-[14px] h-[14px]" type="checkbox" id="title" name="title" value="title1"/>
                    </th>
                    <th className="text-right text-[15px] font-IRANYekanExtra text-secondColor">ردیف</th>
                    </> 
                    :
                    <th className="text-right pr-[17px] text-[15px] font-IRANYekanExtra text-secondColor">ردیف</th>
                    }
                    <th className="text-[15px] text-right font-IRANYekanExtra text-secondColor">{titleRow[0]}</th>
                    <th className="text-[15px] text-right font-IRANYekanExtra text-secondColor">{titleRow[1]}</th>
                    <th className="text-[15px] text-right font-IRANYekanExtra text-secondColor">{titleRow[2]}</th>
                    <th className="text-[15px] text-right font-IRANYekanExtra text-secondColor">{titleRow[3]}</th>
                    <th className="text-[15px] text-right font-IRANYekanExtra text-secondColor">{titleRow[4]}</th>
                    {titleRow[3] === "عملیات" || titleRow[4] === "عملیات" || titleRow[5] === "عملیات" ? 
                    <th className="rounded-l-[15px] text-center pl-[17px] text-[15px] font-IRANYekanExtra text-secondColor">عملیات</th>
                    : null}
                </tr>
                :
                null
            }
            </table>

        </div>
    )
}

export default TableMain;