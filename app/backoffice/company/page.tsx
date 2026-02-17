"use client";

import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import axios from "axios";
import { config } from "@/app/config";

export default function Page() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [taxCode, setTaxcode] = useState("");

  useEffect(()=>{
    fetchData();
  },[]);

  const fetchData = async () => {
    try {
      const res = await axios.get(`${config.apiUrl}/company/list`);
      if (res.data) {
        setName(res.data.name ?? "");
        setAddress(res.data.address ?? "");
        setPhone(res.data.phone ?? "");
        setEmail(res.data.email ?? "");
        setTaxcode(res.data.taxCode ?? "");
      }
    } catch (err: any) {
      Swal.fire({
        icon: "error",
        title: "ผิดพลาด",
        text: err.message,
      });
    }
  }

  const  handleSave  = async () => {
    try {
      const payload = {
        name:name,
        address:address,
        phone:phone,
        email:email,
        taxCode:taxCode,
      }
      await axios.post(`${config.apiUrl}/company/create`,payload)
      Swal.fire({
        icon:"success",
        title:"บันทึกข้อมูลเรียบร้อย",
        timer:2000
      })
    } catch (error) {
      Swal.fire({
        icon:"error",
        title:"ผิดพลาด",
        text:"ไม่สามารถบันทึกข้อมูลได้",
        timer:2000
      })
    }
    
  };

  return (
    <div>
      <h1 className="flex text-2xl pb-3 font-bold border-b-2 border-blue-500 text-blue-500">ข้อมูลร้าน</h1>
      <div>
        <div className="pt-3">ชื่อร้าน</div>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-white"
        />

        <div>ที่อยู่</div>
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="w-full bg-white"
        />

        <div>เบอร์โทรศัพท์</div>
        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full bg-white"
        />

        <div>อีเมล</div>
        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-white"
        />

        <div>รหัสประจำตัวผู้เสียภาษี</div>
        <input
          type="text"
          value={taxCode}
          onChange={(e) => setTaxcode(e.target.value)}
          className="w-full bg-white"
        />

        <button className="flex items-center border mt-5 rounded-md p-2 bg-blue-500 text-white cursor-pointer"onClick={handleSave}>
          <i className="fa fa-save mr-2" ></i>
          บันทึก
        </button>
      </div>
    </div>
  );
}
