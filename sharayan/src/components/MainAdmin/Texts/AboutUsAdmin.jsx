import { useState } from 'react';
import { FaUsers } from "react-icons/fa";
import {ButtonMain } from "../../../components";
import { ClassicEditor, Essentials, Bold, Italic, Font, Paragraph } from 'ckeditor5';
import 'ckeditor5/ckeditor5.css';
import "./CkEditorStyle/ccc.css";
 


const AboutUsAdmin = (props) => {

    const [ck, setCk] = useState(false);

    var waitCKEDITOR = setInterval(function() {

        clearInterval(waitCKEDITOR);
        if(!ck) {
            setCk(true)
        ClassicEditor
        .create( document.querySelector( '#editor' ), {
            
         language: {
             // The UI will be English.
             ui: 'fa',
             // But the content will be edited in Arabic.
             content: 'fa'
         },
            plugins: [ Essentials, Bold, Italic, Font, Paragraph ],
            toolbar: {
                items: [
                    'undo', 'redo', '|', 'bold', 'italic', '|',
                    'fontSize', 'fontFamily', 'fontColor', 'fontBackgroundColor'
                ]
            }
        } )

        
        .then( 
            setCk(true)
    )
        .catch( /* ... */) }

 }, 100/*milli*/);


    return(
        <div className="px-5">
            <div className="bg-white rounded-[10px]">
                <div className="px-[15px] py-[13px] w-full flex justify-between items-center border-b-[0.5px] border-filterGray">
                    <div className="flex items-center">
                       <FaUsers fill="#395953" size={'24'}/>
                       <p className="font-IRANYekanExtra text-[15px] text-adminColor mr-[10px]">متن صفحه ی درباره ما</p>
                    </div>
                    <div className="w-[107px] h-[40px]">
                        <ButtonMain btFunction ><p className="text-[15px] font-IRANYekanExtra">ویرایش</p></ButtonMain>
                    </div>
                    

                </div>
                <div className="mt-[20px] mb-[80px] mx-[53px] border-[2px] rounded-[15px] border-borderGray h-[1266px] py-3">
                <div id="editor">
                <p>متن را اینجا بنویسید</p>
                </div>
            </div>

            </div>
            
        </div>
    )
}

export default AboutUsAdmin;