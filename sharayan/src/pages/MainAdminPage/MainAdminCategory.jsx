import React, { useState, useEffect } from "react";
import { axiosReq } from "../../commons/axiosReq";
import User from "../../assets/icon/NewsIcons/MainAdmin/NewsPerson"
import Search from "../../assets/icon/NewsIcons/MainAdmin/NewsSearch"
import Report from "../../assets/icon/NewsIcons/MainAdmin/NewsReport"
import { MainAdminTables, AddModalWriters, DeleteModalWriters } from "../../components"
import AddModalAdmin from "../../components/MainAdmin/Modals/AddModalAdmin";
import SettingModal from "../../components/MainAdmin/Modals/SettingModal";
import { Link, useNavigate } from "react-router-dom";
import Cookies from 'universal-cookie';
const MainAdminUsers = () => {


    const titleRow = ["نام", "نام خانوادگی", "کدملی", "ادمین", "نام کاربری", "رمز عبور"];
    const adminList = ["علی", "احمدی", "0020163258", "09120760563", "A1324", "A"]
    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showSettingModal, setShowSettingModal] = useState(false);
    const [showBlockModal, setShowBlockModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [reCheck, setRecheck] = useState(false);
    const [writersList, setWritersList] = useState([]);
    const [data, setData] = useState();
    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [count, setCount] = useState();
    const [page, setPage] = useState(1);
    const [row, setRow] = useState(10);
    const itemsPerPage = 10;
    let navigate = useNavigate();

    const GetData = async () => {
        const writersData = await axiosReq("user/GetUsers?page=" + page + "&&pageSize=" + row + "&&search=" + search, "get");
        console.log(writersData)
        // setWritersList(writersData?.data)
        // setCount(writersData?.count)
        setWritersList(writersData)
        setCount(writersData?.count)
    }
    const auth = async () => {
        const cookies = new Cookies();
        var token = cookies.get('token');
        console.log(token)
        console.log(cookies.get('role'))
        if (!token) {
            navigate("/");
        }
        else {
            //     if( cookies.get('role')=="Admin")
            //    {

            GetData()
            //    }


            //     else {
            //         navigate("/admin");

            //     }
        }
    }
    useEffect(() => {

        auth();
    }, [reCheck, search, page, row,]);


    // const currentItems = writersList.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    return (
        <div>
            <div className="p-[20px] flex justify-between items-center border-b-2 border-borderGray">
                <div className="flex justify-start items-center">
                    <div><User color={'black'} /></div>
                    <p className="font-IRANYekanExtra text-[15px] mr-[15px]">دسته بندی ها</p>
                </div>
                <div className="flex justify-start items-center">
                    <div className="w-[238px] h-[40px] rounded-[10px] shadow-search-shadow p-[10px] flex justify-between items-center">
                        <input onChange={(e) => setSearch(e.target.value)} className="font-IRANYekanNormal focus:outline-none placeholder-lightGray" type="text" placeholder="جستجو کنید ..." />
                        <button><Search /></button>
                    </div>
                    <button className="w-[121px] h-[40px] hoverBgYellow bg-mainColor shadow-norm-shadow rounded-[10px] mr-[10px] flex justify-center items-center ">
                        <div><Report /></div>
                        <p className="font-IRANYekanBold text-[14px] text-white mr-[7px]">گزارش گیری</p>
                    </button>
                    <button onClick={() => setShowAddModal(true)} className="w-[154px] h-[40px] bg-mainColor shadow-norm-shadow rounded-[10px] mr-[10px] flex justify-center items-center ">
                        <p className="font-IRANYekanLight text-[28px] text-white">+</p>
                        <p className="font-IRANYekanBold text-[14px] text-white mr-[7px]">افزودن ادمین</p>
                    </button>
                </div>
            </div>
            <div className="pt-[20px] px-[20px] pb-[280px]">
                <div className="flex items-center justify-evenly">
                    <Link to={"/chat"} className="w-[30%] h-[100px]  flex justify-center items-center rounded-3xl  shadow-3xl">
                        <p className="font-IRANYekanBold text-[18px] text-mainColor2 ">چت صوتی و متنی</p>
                    </Link>
                    <div className="w-[30%] h-[100px] flex justify-center items-center rounded-3xl shadow-3xl">
                        <p className="font-IRANYekanBold text-[18px] text-mainColor2 "></p>
                    </div>
                    <button className="w-[30%] h-[100px]  flex justify-center items-center rounded-3xl shadow-3xl">
                        <p className="font-IRANYekanBold text-[18px] text-mainColor2 "></p>
                    </button>
                </div>


            </div>



        </div>
    )
}

export default MainAdminUsers;