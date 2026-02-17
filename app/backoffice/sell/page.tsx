"use client";

import { useState, useEffect, use } from "react";
import { config } from "../../config";
import axios from "axios";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";


export default function Page() {
  const [serial, setSerial] = useState("");
  const [price, setPrice] = useState(0);
  const [sell, setSell] = useState([]);
  const [id, setId] = useState(0); // ข้อมูลไอดีไว้เเก้ไข
  const [totalAmount, setTotalAmount] = useState(0);
  const router = useRouter();

  const handleSave = async () => {
    try {
      const payload = {
        serial: serial,
        price: price,
      };
      await axios.post(`${config.apiUrl}/sell/create`, payload);
      fetchData();
      Swal.fire({
        title: "บันทึกข้อมูลเรียบร้อย",
        text: "ข้อมูลถูกบันทึกเรียบร้อย",
        icon: "success",
        timer: 2000,
      });
    } catch (error: any) {
      if (error.response && error.response.status === 400) {
        Swal.fire({
          title: "Error",
          text: "ไม่พบรายการสินค้า",
          icon: "error",
        });
      } else {
        Swal.fire({
          title: "Error",
          text: "กรุณากรอกข้อมูลให้ครบถ้วน",
          icon: "error",
        });
      }
    }
  };
  const fetchData = async () => {
    try {
      const res = await axios.get(`${config.apiUrl}/sell/list`);
      setSell(res.data);
      let total = 0;
      for (let i = 0; i < res.data.length; i++) {
        total += res.data[i].price;
      }
      setTotalAmount(total);
    } catch (error: any) {
      Swal.fire({
        title: "Error",
        text: error.message,
        icon: "error",
      });
    }

  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id: number) => {
    try {
      const button = await Swal.fire({
        title: "ยืนยันการลบข้อมูล",
        text: "คุณต้องการลบข้อมูลนี้หรือไม่?",
        icon: "warning",
        showCancelButton: true,
        showConfirmButton: true,
      });
      if (button.isConfirmed) {
        await axios.delete(`${config.apiUrl}/sell/remove/${id}`);
        await fetchData();
        Swal.fire({
          icon: "success",
          title: "ลบข้อมูลเรียบร้อย",
        });
      }
    } catch (error: any) {
      Swal.fire({
        title: "Error",
        icon: "error",
        text: error.message,
      });
    }
  };

  const handleConfrim = async () => {
    try {
      const button = await Swal.fire({
        title: "ยืนยันการขาย",
        text: "คุณต้องการยืนยันการขายนี้หรือไม่?",
        icon: "question",
        showCancelButton: true,
        showConfirmButton: true,
      });
      if (button.isConfirmed) {
        await axios.post(`${config.apiUrl}/sell/confirm`);
        await fetchData();

      }
    } catch (error: any) {
      console.error(error);
      Swal.fire({
        title: "เกิดข้อผิดพลาด",
        icon: "error",
        text: error.message,
      });
    }
  };

  return (
    <div>
      <div className=" flex justify-between mb-5">
        <div className="text-4xl font-bold   text-blue-500 ">
          ขายสินค้า
        </div>
        <div className="text-end ">
        <button
          className="btn mt-5"
          onClick={() => router.push('/backoffice/sell/history')}
        >
          <i className="fa-solid fa-clock-rotate-left mr-2"></i>
          ประวัติการขาย
        </button>
        </div>
      </div>
      <div className="flex gap-2 items-end ">
        <div className="p-2 w-full">
          <div>Serial</div>
          <input
            type="text"
            className="form-control"
            placeholder="serial"
            value={serial}
            onChange={(e) => setSerial(e.target.value)}
          />
        </div>
        <div className="p-2">
          <div>price</div>
          <input
            type="number"
            className="form-control"
            placeholder="ราคา"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
          />
        </div>
        <div className="p-2">
          <button
            className="btn flex items-center bg-blue-500 text-white mt-4 rounded-md p-2 hover:bg-blue-700 cursor-pointer"
            onClick={handleSave}
          >
            <i className="fa-solid fa-save mr-2"></i>
            บันทึก
          </button>
        </div>
      </div>

      <table className="table mt-5">
        <thead>
          <tr>
            <th className="text-left">Serial</th>
            <th className="text-left" >รายการสินค้า</th>
            <th className="text-left">ราคา</th>
            <th className="w-27.5"></th>
          </tr>
        </thead>
        <tbody>
          {sell.map((item: any) => (
            <tr key={item.id}>
              <td>{item.product.serial}</td>
              <td>{item.product.name}</td>
              <td className="text-left">
                {item.price.toLocaleString("th-TH", {
                  style: "currency",
                  currency: "THB",
                })}
              </td>
              <td className="text-center">
                <button
                  className="btn-delete "
                  onClick={() => handleDelete(item.id)}
                >
                  <i className="fa-solid fa-trash text-white "></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {sell.length > 0 && (
        <div>
          <div className="mt-5 flex justify-end items-center gap-3 ">
            <div className="text-xl">ยอดรวมทั้งหมด</div>
            <div className="text-xl">
              {totalAmount.toLocaleString("th-TH", {
                style: "currency",
                currency: "THB",
              })}
            </div>
          </div>
          <div className="text-center mt-5">
            <button
              className="bg-blue-500  text-white rounded-md p-2 hover:bg-blue-700 cursor-pointer "
              onClick={handleConfrim}
            >
              <i className="fa-solid fa-check mr-2 "></i>
              ยืนยันการขาย
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
