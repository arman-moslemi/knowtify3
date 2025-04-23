import React from 'react'
import ReactPlayer from 'react-player'
import Play from "../../../assets/icon/User/Play";
import PlaySingle from '../../../assets/icon/User/PlaySingle';
import Myimg from "../../../assets/img/UserImg/videoPic.png"
import myVideo from "../../../assets/video/mainMovie.mp4"

const MainBottom2 = () => {
    return(
        <div className="mt-[155px] flex flex-col items-center bg-ThingPic2-bg bg-no-repeat bg-[left_5rem_bottom_11rem] h800:bg-none">
            <div className="flex flex-col items-center">
                <div className="w-[208px] h-[46px] bg-mainLight rounded-[10px] flex justify-center items-center mb-[16px]">
                    <Play/>
                    <p className="font-IRANYekanExtra text-[18px] mr-[11px]">معرفی پلتفرم ..</p>
                </div>
                <p className="font-IRANYekanExtra text-[25px] c550:text-[20px] mb-2">با دیدن ویدئو بهتر با ما آشنا شو ! </p>
                <p className="font-IRANYekanMedium text-[18px] c550:text-[16px] text-center w-[720px] h800:w-auto mb-[50px] c550:mb-2">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی </p>
            </div>
            <div className="mb-[200px] w-[455px] c550:w-[300px] h-[303px] flex justify-center rounded-[15px]">
                <ReactPlayer 
                className="mainBottomPlayer"
                url={myVideo}
                light={<img src={Myimg} alt='Thumbnail' />}
                width="100%"
                height="100%"
                controls={true}
                playing={true}
                playIcon={<button className='absolute w-[76px] h-[76px] rounded-full bg-videoButton flex justify-center items-center '><PlaySingle/></button>}
                />
            </div>
        </div>
    )
}

export default MainBottom2;