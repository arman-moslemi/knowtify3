import { useLocation } from 'react-router';
import { DetailSubscription } from "../../components";

const DetailSubscriptionPage = () =>{

    const {state} = useLocation();

    return(
        <div>
            <DetailSubscription title={state.title}/>
        </div>
    )
}

export default DetailSubscriptionPage;