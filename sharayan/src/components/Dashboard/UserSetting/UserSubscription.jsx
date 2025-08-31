import StarImg from "../../../assets/img/StarImg.png"
import { ButtonMain } from "../../../components"
const UserSubscription = () => {
    return (
        <>
            <div className="flex xs:flex-col  items-center justify-between">
                <div className="flex items-center">
                    <img src={StarImg} className="w-[60px]" />
                    <div className="flex flex-col mr-[10px]">
                        <span className="font-IRANYekanBold text-[15px] text-black">
                            اشتراک فعلی شما : نقره ای
                        </span>
                        <span className="font-IRANYekanMedium text-[15px] text-black">
                            روزهای باقی مانده : 30 روز
                        </span>
                    </div>
                </div>
                <div className="w-[135px] xs:w-full h-[40px] mr-auto  mt-5 xs:mt-10">
                    <ButtonMain >
                        تمدید اشتراک
                    </ButtonMain>
                </div>
            </div>
        </>
    )
}

export default UserSubscription;
