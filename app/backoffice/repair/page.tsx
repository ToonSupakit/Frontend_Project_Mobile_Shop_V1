"use client";

import { useState, useEffect, use } from "react";
import { config } from "../../config";
import axios from "axios";
import Swal from "sweetalert2";
import Modal from "../modal";
import dayjs from "dayjs";

export default function Page() {
  const [isShowModal, setIsShowModal] = useState(false);
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [remark, setRemark] = useState("");
  const [id, setId] = useState('');
  const [repairs, setRepair] = useState([]);

  // ฟังก์ชันดึงข้อมูลรายการซ่อม จาก API มาแสดงในตาราง ในหน้าเว็บ โดยใช้ useEffect เพื่อให้ดึงข้อมูลเมื่อหน้าเว็บโหลดขึ้นมา
  const fetchData = async () => {
    try {
      const res = await axios.get(`${config.apiUrl}/service/list`);
      setRepair(res.data);
    } catch (err: any) {
      Swal.fire({
        icon: "error",
        title: "ผิดพลาด",
        text: err.message,
      });
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenModal = () => {
    setIsShowModal(true);
  };
  const handleCloseModal = () => {
    setIsShowModal(false);
  };

  const handleSave = async () => {
    try {
      const payload = {
        name: name,
        price: price,
        remark: remark,
      };
      if (id !=='') {
        await axios.put(`${config.apiUrl}/service/update/${id}`, payload);
      } else {
        await axios.post(`${config.apiUrl}/service/create`, payload);
      }

      handleClearForm();
      handleCloseModal();
      fetchData();

      Swal.fire({
        title: "บันทึกข้อมูลเรียบร้อย",
        icon: "success",
      });
    } catch (error: any) {
      Swal.fire({
        title: "error",
        icon: "error",
        text: error.message,
      });
    }
  };

  const handleClearForm = () => {
    setName("");
    setPrice(0);
    setRemark("");
    setId('');
  };

  const handleDelete = async (id: number) => {
    try {
      const button = await Swal.fire({
        icon: "question",
        title: "คุณต้องการลบข้อมูลนี้หรือไม่",
        showCancelButton: true,
        showConfirmButton: true,
      });
      if (button.isConfirmed) {
        await axios.delete(`${config.apiUrl}/service/remove/${id}`);
        fetchData();
        Swal.fire({
          icon: "success",
          title: "ลบข้อมูลเรียบร้อย",
        });
      }
    } catch (error: any) {
      Swal.fire({
        icon: "error",
        title: "ผิดพลาด",
        text: error.message,
      });
    }
  };

  const handleEdit = (id: number) => {
    const repair = repairs.find((repair: any) => repair.id === id) as any;
    if (repair) {
      setId(repair.id);
      setName(repair.name);
      setPrice(repair.price);
      setRemark(repair.remark);
      handleOpenModal();
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold pb-3 border-b-2 border-blue-500 text-blue-500">
        งานบริการ
      </h1>
      <div>
        <button
          className="flex items-center bg-blue-500 text-white mt-4 rounded-md p-2 hover:bg-blue-700 cursor-pointer"
          onClick={handleOpenModal}
        >
          <i className="fa-solid fa-plus mr-2"></i>
          บันทึกข้อมูล
        </button>

        <table className="table mt-5  ">
          <thead>
            <tr>
              <th className="text-left">ชื่องานบริการ</th>
              <th className="text-left">ราคา</th>
              <th className="text-left">หมายเหตุ</th>
              <th className="text-left">วันที่บันทึก</th>
              <th className="w-15"></th>
            </tr>
          </thead>

          <tbody>
            {repairs.map((repair: any) => (
              <tr key={repair.id}>
                <td>{repair.name}</td>
                <td className="text-left">{repair.price.toLocaleString()}</td>
                <td>{repair.remark}</td>
                <td>{dayjs(repair.payDate).format("DD/MM/YYYY")}</td>
                <td className="text-center flex">
                  <button
                    className="btn-edit mr-2  "
                    onClick={() => handleEdit(repair.id)}
                  >
                    <i className="fa-solid fa-pen-to-square"></i>
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(repair.id)}
                  >
                    <i className="fa-solid fa-trash"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isShowModal}
        title="บันทึกงานบริการ"
        onClose={handleCloseModal}
      >
        <div>
          <div>ชื่องานบริการ</div>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="mt-4">
          <div>ราคา</div>
          <input
            type="text"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
          />
        </div>
        <div className="mt-4">
          <div>หมายเหตุ</div>
          <input
            type="text"
            value={remark}
            onChange={(e) => setRemark(e.target.value)}
          />
        </div>

        <div className="text-center">
          <button
            className="bg-blue-500 text-white mt-4 rounded-md p-2 hover:bg-blue-700 cursor-pointer px-4"
            onClick={handleSave}
          >
            <i className="fa-solid fa-save mr-2"></i>
            บันทึก
          </button>
        </div>
      </Modal>
    </div>
  );
}

