"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import axios from "axios";
import { config } from "../config";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import Modal from "./modal";

export default function Sidebar() {
  const [name, setName] = useState("");
  const [level, setLevel] = useState("");
  const router = useRouter();
  const [isShow, setIsShow] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleShowModal = () => {
    setIsShow(true);
  };
  const handleCloseModal = () => {
    setIsShow(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");
      const header = {
        Authorization: `Bearer ${token}`,
      };
      const res = await axios.get(`${config.apiUrl}/user/info`, {
        headers: header,
      });

      setName(res.data.name);
      setUsername(res.data.username);
      setLevel(res.data.level);
    } catch (error: any) {
      Swal.fire({
        title: "Error",
        text: error.message,
        icon: "error",
      });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/signin");
  };

  const handleSave = async () => {
    try {
      if (password !== confirmPassword) {
        Swal.fire({
          title: "Error",
          text: "รหัสผ่านไม่ตรงกัน",
          icon: "error",
        });
        return;
      }
      const payload = {
        name: name,
        username: username,
        password: password,
        level: level,
      };

      const token = localStorage.getItem("token");
      const headers = {
        Authorization: `Bearer ${token}`,
      };

      await axios.put(`${config.apiUrl}/user/update`, payload, {
        headers: headers,
      });
      fetchData();
      handleCloseModal();
      Swal.fire({
        title: "Success",
        text: "แก้ไขข้อมูลเรียบร้อย",
        icon: "success",
        timer: 2000,
      });
    } catch (error: any) {
      Swal.fire({
        title: "Error",
        text: error.message,
        icon: "error",
      });
    }
  };

  return (
    <>
    <div className="bg-blue-500 h-screen w-64 fixed ">
      <div className="bg-blue-800 p-4 text-white text-md">
        <h1 className="text-xl">MobileShop version 1.0</h1>
        <div>
          <div className="py-2 ">
            <i className="fa fa-user mr-2 "></i>
            <span>
              {name} : {level}
            </span>
            <button
              onClick={handleShowModal}
              className=" bg-blue-400 rounded-full p-1 cursor-pointer ml-0.5  mb-2 hover:bg-blue-700 float-right "
            >
              <i className="fa fa-pencil"></i>
              <span></span>
            </button>
          </div>
        </div>
      </div>
      <div>
        <div className="p-5 text-white text-xl flex flex-col gap-2">
          {level === "admin" && (
            <div>
              <div>
                <Link href="/backoffice/dashboard" className="flex items-center mb-2 py-2 rounded hover:bg-blue-700">
                  <i className="fa fa-tachometer-alt mr-2 w-6.5 text-center"></i>
                  Dashboard
                </Link>
              </div>
              <hr />
              <div>
                <Link rel="stylesheet" href="/backoffice/buy" className="flex items-center mt-2  py-2 rounded hover:bg-blue-700">
                  <i className="fa fa-shopping-cart mr-2 w-6.5 text-center"></i>
                  ซื้อสินค้า
                </Link>
              </div>
            </div>
          )}
          <hr />
          <div>
            <Link rel="stylesheet" href="/backoffice/sell" className="flex items-center  py-2 rounded hover:bg-blue-700">
              <i className="fa fa-dollar mr-2 w-6.5 text-center"></i>
              ขายสินค้า
            </Link>
          </div>
          <hr />
          <div>
            <Link rel="stylesheet" href="/backoffice/repair" className="flex items-center  py-2 rounded hover:bg-blue-700">
              <i className="fa fa-wrench mr-2 w-6.5 text-center"></i>
              ซ่อมสินค้า
            </Link>
          </div>
          <hr />
          {level === "admin" && (
            <div>
              <div>
                <Link rel="stylesheet" href="/backoffice/company" className="flex items-center mb-2   py-2 rounded hover:bg-blue-700">
                  <i className="fa fa-building mr-2 w-6.5 text-center"></i>
                  ข้อมูลร้าน
                </Link>
              </div>
              <hr />
              <div>
                <Link rel="stylesheet" href="/backoffice/user" className="flex items-center mt-2  py-2 rounded hover:bg-blue-700">
                  <i className="fa fa-users mr-3 w-6.5 text-center"></i>
                  ผู้ใช้งาน
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="ml-4 mr-4 absolute bottom-5 w-56">
        <button
          className="text-white bg-red-600 rounded-md p-2  hover:bg-red-700 cursor-pointer"
          onClick={handleLogout}
        >
          <i className="fa fa-sign-out-alt mr-2 "></i>
          ออกจากระบบ
        </button>
      </div>
    </div>

    <Modal
      isOpen={isShow}
      onClose={handleCloseModal}
      title="แก้ไขข้อมูลผู้ใช้งาน"
    >
      <div >
        <div>ชื่อผู้ใช้งาน</div>
        <input
          type="text"
          className="form-control"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="ชื่อผู้ใช้งาน"
        />

        <div className="mt-3">username</div>
        <input
          type="text"
          className="form-control"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="username"
        />

        <div className="mt-3">รหัสผ่าน</div>
        <input
          type="password"
          className="form-control"
          onChange={(e) => setPassword(e.target.value)}
          placeholder="รหัสผ่าน"
        />

        <div className="mt-3">ยืนยันรหัสผ่าน</div>
        <input
          type="password"
          className="form-control"
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="ยืนยันรหัสผ่าน"
        />

        <div className="mt-3">
          <button
            onClick={handleSave}
            className="btn bg-blue-500 text-white rounded-md  hover:bg-blue-700 cursor-pointer p-3"
          >
            <i className="fa fa-save mr-2"></i>
            บันทึก
          </button>
        </div>
      </div>
    </Modal>
    </>
  );
}
