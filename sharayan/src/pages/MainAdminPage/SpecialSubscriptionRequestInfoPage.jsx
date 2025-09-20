import { SpecialSubscriptionRequestInfo } from "../../components";
import { useLocation } from "react-router-dom";

const SpecialSubscriptionRequestInfoPage = () => {
    const location = useLocation();
    const { requestID, userFullName, userPhoneNumber } = location.state || {};
    return (
        <div>
            <SpecialSubscriptionRequestInfo requestID={requestID} userFullName={userFullName} userPhoneNumber={userPhoneNumber} />
        </div>
    )
}

export default SpecialSubscriptionRequestInfoPage;