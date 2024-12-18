import { useLocation } from 'react-router';
import { EditSubscription } from "../../components";



const EditSubscriptionPage = () =>{

    const {state} = useLocation();

    return(
        <div>
            <EditSubscription title={state.title}/>
        </div>
    )
}

export default EditSubscriptionPage;