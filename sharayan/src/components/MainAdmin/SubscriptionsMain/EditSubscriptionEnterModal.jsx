import {InputWithIcon} from "../../../components"

const EditSubscriptionEnterModal = (props) => {
    return(
        <div className="pt-[24px] pb-[30px] flex flex-wrap">
            <div className="w-[49%] ml-[2%] mb-4">
                <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">مورد اول لیست</p>
                <InputWithIcon />
            </div>
            <div className="w-[49%] mb-4">
                <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">مورد دوم لیست</p>
                <InputWithIcon />
            </div>
            <div className="w-[49%] ml-[2%] mb-4">
                <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">مورد سوم لیست</p>
                <InputWithIcon />
            </div>
            <div className="w-[49%] mb-4">
                <p className="font-IRANYekanBold text-[15px] text-secondColor mb-1">مورد چهارم لیست</p>
                <InputWithIcon />
            </div>
            
            
        </div>
    )
}

export default EditSubscriptionEnterModal;