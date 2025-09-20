import { GroupNews } from "../../../components";
import { useMediaQuery } from 'react-responsive';
import Pic1 from "../../../assets/icon/User/MainCenterPic1";
import Pic2 from "../../../assets/icon/User/MainCenterPic2";
import Pic3 from "../../../assets/icon/User/MainCenterPic3";
import Icon1 from "../../../assets/icon/User/AnalysMsg";
import Icon2 from "../../../assets/icon/User/MainCenterIcon2";
import Icon3 from "../../../assets/icon/User/MainCenterIcon3";
import Icon4 from "../../../assets/icon/User/MainCenterIcon4";
import Sentiment from "../../../assets/icon/User/Sentiment";
import Hashtag from "../../../assets/icon/User/Hashtag";
import Chatbot from "../../../assets/icon/User/Chatbot";
import Diagram from "../../../assets/icon/User/Diagram";
import { useTranslation } from "react-i18next";
const MainCenter = () => {
    const { t, i18n } = useTranslation("mainCenter");
    const isFA = (i18n.language || "fa").startsWith("fa");
    const dir = isFA ? "rtl" : "ltr";
    const isSmallScreen = useMediaQuery({ query: '(max-width: 800px)' });
    const isSmallerScreen = useMediaQuery({ query: '(max-width: 400px)' });
    const s1 = t("blocks.stay_informed", { returnObjects: true });
    const s2 = t("blocks.deep_understanding", { returnObjects: true });
    const s3 = t("blocks.smart_decisions", { returnObjects: true });
    const Collection1 = [
        {
            title: s1.items[0].title,
            text: s1.items[0].text,
            icon: <Icon1 />
        },
        {
            title: s1.items[1].title,
            text: s1.items[1].text,
            icon: <Icon2 />
        },

    ];
    const Collection2 = [
        {
            title: s2.items[0].title,
            text: s2.items[0].text,
            icon: <Sentiment />
        },
        {
            title: s2.items[1].title,
            text: s2.items[1].text,
            icon: <Hashtag />
        },
        {
            title: s2.items[2].title,
            text: s2.items[2].text,
            icon: <Icon2 />
        },
    ];
    const Collection3 = [
        {
            title: s3.items[0].title,
            text: s3.items[0].text,
            icon: <Chatbot />
        },
        {
            title: s3.items[1].title,
            text: s3.items[1].text,
            icon: <Diagram />
        },
        {
            title: s3.items[2].title,
            text: s3.items[2].text,
            icon: <Icon4 />
        },
    ];

    return (
        <div dir={dir} className="px-[50px] md:px-[20px]">
            <div className="bg-bgGray rounded-[50px] mb-[57px]"><GroupNews
                link={'/service'}
                title={t('blocks.stay_informed.title')}
                text={t('blocks.stay_informed.text')}
                pic={<Pic1 width={isSmallScreen ? '300' : '582'} height={isSmallScreen ? '300' : '565'} />}
                collection={Collection1}
            /></div>
            <div className="mb-[38px]"><GroupNews
                link={'/service'}
                title={t('blocks.deep_understanding.title')}
                text={t('blocks.deep_understanding.text')}
                pic={<Pic2 width={isSmallScreen ? '300' : '594'} height={isSmallScreen ? '300' : '563'} />}
                collection={Collection2}
                left={true}
            /></div>
            <div className="bg-bgGray rounded-[50px]"><GroupNews
                link={'/service'}
                title={t('blocks.smart_decisions.title')}
                text={t('blocks.smart_decisions.text')}
                pic={<Pic3 width={isSmallerScreen ? '300' : isSmallScreen ? '400' : '674'} height={isSmallScreen ? '300' : '450'} />}
                collection={Collection3}
            /></div>
        </div>
    )
}

export default MainCenter;