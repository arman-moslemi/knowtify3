import { useState } from 'react';
import { FaUsers } from "react-icons/fa";
import {ButtonMain } from "../../../components";
import {CKEditor} from 'ckeditor4-react';
import './CkEditorStyle/ccc.css';



const AboutUsAdmin = (props) => {
    const [data, setData] = useState('');

    const handleEditorChange = (event) => {
        setData(event.editor.getData());
    };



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
                <div className="mt-[20px] mb-[80px] mx-[53px] rounded-[15px]  h-[1266px] ">
                
        

 <CKEditor

                data={data}
                onChange={handleEditorChange}
                config={{
                    language: 'fa',
                    toolbar: [
                        { name: 'basicstyles', items: ['Bold', 'Italic'] },
                        { name: 'paragraph', items: ['NumberedList', 'BulletedList'] },
                        { name: 'styles', items: ['FontSize', 'FontFamily', 'FontColor', 'FontBackgroundColor'] },
                        { name: 'editing', items: ['Undo', 'Redo'] },
                        { name: 'insert', items: ['Image'] } ,
                        {name:'up'}
                    ],
                    filebrowserUploadUrl: 'C:/Users/Pictures/Screenshots/', // مسیر آپلود تصویر
                    filebrowserImageUploadUrl: 'C:/Users/Pictures/Screenshots/?type=Images' // مسیر آپلود تصویر
                              }}
                
                  className="ck-editor__editable"
            />
            </div>
            </div>

            </div>
            
        
    )
}

export default AboutUsAdmin;