"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import axios from "axios";
import { config } from "@/app/config";
import Modal from "@/app/backoffice/modal";

export default function Page() {
  const [isOpen, setIsOpen] = useState(false);
  const [serial, setSerial] = useState("");
  const [name, setName] = useState("");
  const [release, setRelease] = useState("");
  const [color, setColor] = useState("");
  const [price, setPrice] = useState(0);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [remark, setRemark] = useState("");
  const [products, setProduct] = useState([]); //สินค้าที่ซื้อ
  const [id, setId] = useState(0); //เอาไว้เเก้ไขข้อมูล
  const [qty, setQty] = useState(1); //จำนวนสินค้า

  // pagination //
  // หน้าปัจจุบัน
  const [page, setPage] = useState(1);
  // จำนวนหน้า
  const [totalPage, setTotalPage] = useState(1);
  // จำนวนรายการทั้งหมด
  const [totalRows, setTotalRows] = useState(0);

  useEffect(() => {
    fetchData();
  }, [page]);

  const fetchData = async () => {
    try {
      const response = await axios.get(`${config.apiUrl}/buy/list?page=${page}`);
      setProduct(response.data.products);
      setTotalPage(response.data.totalPages);
      setTotalRows(response.data.totalRows);
    } catch (err: any) {
      Swal.fire({
        icon: "error",
        title: "ผิดพลาด",
        text: err.message,
      });
    }
  };

  const handleOpenModal = () => {
    setIsOpen(true);
  };

  const handleCloseModal = () => {
    setIsOpen(false);
  };

  const handleSave = async () => {
    try {
      const payload = {
        serial: serial,
        name: name,
        release: release,
        color: color,
        price: price,
        customerName: customerName,
        customerPhone: customerPhone,
        customerAddress: customerAddress,
        remark: remark,
        qty: qty,
      };

      if (id === 0) {
        //เพิ่มรายการ
        await axios.post(`${config.apiUrl}/buy/create`, payload);
      } else {
        //เเก้ไขรายการ
        await axios.put(`${config.apiUrl}/buy/update/${id}`, payload);
        setId(0);
      }

      Swal.fire({
        icon: "success",
        title: "บันทึกข้อมูลเรียบร้อย",
        text: "ข้อมูลถูกบันทึกเรียบร้อย",
        timer: 2000,
      });

      handleCloseModal();
      fetchData();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "ผิดพลาด",
        text: "ไม่สามารถบันทึกข้อมูลได้",
      });
    }
  };

  const handleEdit = (id: number) => {
    const product = products.find((product: any) => product.id === id) as any;
    setSerial(product.serial ?? "");
    setName(product.name);
    setRelease(product.release);
    setColor(product.color);
    setPrice(product.price);
    setCustomerName(product.customerName);
    setCustomerPhone(product.customerPhone);
    setCustomerAddress(product.customerAddress ?? "");
    setRemark(product.remark ?? "");
    setId(product.id);

    handleOpenModal();
  };

  const handleDelete = async (id: number) => {
    try {
      const button = await Swal.fire({
        title: "คุณแน่ใจหรือไม่ที่จะลบข้อมูลนี้?",
        icon: "question",
        showCancelButton: true,
        showConfirmButton: true,
      });
      if (button.isConfirmed) {
        await axios.delete(`${config.apiUrl}/buy/remove/${id}`);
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
        text: "ไม่สามารถลบข้อมูลได้",
      });
    }
  };

  const handleclear = () => {
    setSerial("");
    setName("");
    setRelease("");
    setColor("");
    setPrice(0);
    setCustomerName("");
    setCustomerPhone("");
    setCustomerAddress("");
    setRemark("");
    setQty(1);
  };

  const exportToExcel = async ()=>{
      try {
        const payload = {
          products:products
        }

        const response = await axios.post(`${config.apiUrl}/buy/export`, payload );
        const fileName = response.data.fileName;
        const a = document.createElement('a')
        a.href = config.apiUrl + '/uploads/' + fileName
        a.download = fileName;
        a.target = '_blank';
        a.click();
      } catch (err:any) {
        Swal.fire({
          icon:"error",
          title:"ผิดพลาด",
          text: err.message
        })
        
      }
    }

  return (
    <div>
      <h1 className="flex text-2xl pb-3 font-bold border-b-2 border-blue-500 text-blue-500">
        รายการซื้อ
      </h1>

      <div>
        <button
          className="flex items-center border mt-5 rounded-md p-2 bg-blue-500 text-white cursor-pointer hover:bg-blue-900"
          onClick={() => {
            handleOpenModal();
            handleclear();
          }}
        >
          <i className="fa-solid fa-plus mr-1 "></i>
          เพิ่มรายการ
        </button>

        <button
         className=" items-center border mt-5 rounded-md p-2 bg-blue-500 text-white cursor-pointer hover:bg-blue-900" onClick={exportToExcel}>
          <i className="fa-solid fa-file-excel mr-2"></i>
          ส่งออกเป็นไฟล์ Excel
        </button>

        <table className="table mt-3">
          <thead>
            <tr>
              <th className="text-left">serial</th>
              <th className="text-left">ชื่อสินค้า</th>
              <th className="text-left">รุ่น</th>
              <th className="text-left">สี</th>
              <th className="text-left">ราคา</th>
              <th className="text-left">ชื่อลูกค้า</th>
              <th className="text-left">เบอร์โทรศัพท์</th>
              <th className="text-left">หมายเหตุ</th>
              <th className="w-25"> </th>
            </tr>
          </thead>
          <tbody>
            {products.map((product: any) => (
              <tr key={product.id}>
                <td>{product.serial}</td>
                <td>{product.name}</td>
                <td>{product.release}</td>
                <td>{product.color}</td>
                <td>
                  {product.price.toLocaleString("th-TH", {
                    style: "currency",
                    currency: "THB",
                  })}
                </td>
                <td>{product.customerName}</td>
                <td>{product.customerPhone}</td>
                <td>{product.remark}</td>
                <td className="text-center flex">
                  <button
                    className="btn-edit mr-2 "
                    onClick={() => handleEdit(product.id)}
                  >
                    <i className="fa-solid fa-pen-to-square "></i>
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(product.id)}
                  >
                    <i className="fa-solid fa-trash "></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div>
          <div className="mt-2">รายการทั้งหมด{totalRows} รายการ</div>
          <div>
            หน้า{page} จาก {totalPage}
          </div>
          <div className="flex gap-1 items-center justify-center">
            <button
              className="btn"
              disabled={page === 1}
              onClick={() => setPage(1)}
            >
              หน้าแรก
            </button>

            <button
              className="btn"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              ‹
            </button>

            {Array.from({ length: totalPage }, (_, i) => (
              <button
                key={i}
                className={`btn ${page === i + 1 ? "btn-active" : ""}`}
                onClick={() => setPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}

            <button
              className="btn"
              disabled={page === totalPage}
              onClick={() => setPage(page + 1)}
            >
              ›
            </button>

            <button
              className="btn"
              disabled={page === totalPage}
              onClick={() => setPage(totalPage)}
            >
              หน้าสุดท้าย
            </button>
          </div>
        </div>
      </div>
      <Modal title="เพิ่มรายการ" isOpen={isOpen} onClose={handleCloseModal}>
        <div>serial สินค้า</div>
        <input
          type="text"
          value={serial}
          onChange={(e) => setSerial(e.target.value)}
          className="w-full"
        />

        <div className="mt-2">ชื่อสินค้า</div>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full"
        />

        <div className="mt-2">รุ่น</div>
        <input
          type="text"
          value={release}
          onChange={(e) => setRelease(e.target.value)}
          className="w-full"
        />

        <div className="mt-2">สี</div>
        <input
          type="text"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="w-full"
        />

        <div className="mt-2">ราคา</div>
        <input
          type="text"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          className="w-full"
        />

        <div className="mt-2">ชื่อลูกค้า</div>
        <input
          type="text"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          className="w-full"
        />

        <div className="mt-2">เบอร์โทรศัพท์</div>
        <input
          type="text"
          value={customerPhone}
          onChange={(e) => setCustomerPhone(e.target.value)}
          className="w-full"
        />

        <div className="mt-2">ที่อยู่</div>
        <input
          type="text"
          value={customerAddress}
          onChange={(e) => setCustomerAddress(e.target.value)}
          className="w-full"
        />

        <div className="mt-2">หมายเหตุ</div>
        <input
          type="text"
          value={remark}
          onChange={(e) => setRemark(e.target.value)}
          className="w-full"
        />

        <div className="mt-2">จำนวนสินค้า</div>
        <input
          type="text"
          value={qty}
          onChange={(e) => setQty(Number(e.target.value ?? 0))}
          className="w-full"
        />

        <div className="mt-2">
          <button
            className="flex text-center justify-center items-center border mt-5 rounded-md p-2  bg-blue-500 text-white cursor-pointer "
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
