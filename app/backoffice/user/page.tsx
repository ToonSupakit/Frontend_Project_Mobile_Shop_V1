"use client";

import { useState, useEffect, use } from "react";
import { config } from "../../config";
import axios from "axios";
import Swal from "sweetalert2";
import Modal from "../modal";

export default function Page() {
  const [users, setUsers] = useState([]);
  const [isShowModal, setIsShowModal] = useState(false);
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [level, setLevel] = useState("user");
  const [levelList, setLevelList] = useState(["admin", "user"]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axios.get(`${config.apiUrl}/user/list`);
      setUsers(response.data);
    } catch (error: any) {
      Swal.fire({
        icon: "error",
        title: "error",
        text: error.message,
      });
    }
  };

  const handleOpenModal = () => {
    setIsShowModal(true);
  };
  const handleCloseModal = () => {
    setIsShowModal(false);
  };

  const handleSave = async () => {
    try {
      if (password !== passwordConfirm) {
        Swal.fire({
          icon: "error",
          title: "ผิดพลาด",
          text: "รหัสผ่านไม่ตรงกัน",
        });
        return;
      }
      const payload = {
        name: name,
        username: username,
        password: password,
        level: level,
      };
      if (id === "") {
        await axios.post(`${config.apiUrl}/user/create`, payload);
      } else {
        await axios.put(`${config.apiUrl}/user/update/${id}`, payload);
        setId("");
      }

      fetchData();
      handleCloseModal();
      Swal.fire({
        title: "บันทึกข้อมูลเรียบร้อย",
        text: "ข้อมูลถูกบันทึกเรียบร้อย",
        icon: "success",
      });
    } catch (error: any) {
      Swal.fire({
        title: "ผิดพลาด",
        text: error.message,
        icon: "error",
      });
    }
  };

  const handleEdit = async (id: string) => {
    const user = users.find((user: any) => user.id === id) as any;
    setId(user.id);
    setName(user.name);
    setUsername(user.username);
    setLevel(user.level);
    setIsShowModal(true);
    handleOpenModal();
  };

  const handleDelete = async (id: string) => {
    try {
      const button = await Swal.fire({
        title: "ยืนยันการลบข้อมูล",
        text: "คุณต้องการลบข้อมูลนี้หรือไม่?",
        icon: "warning",
        showCancelButton: true,
        showConfirmButton: true,
      });
      if (button.isConfirmed) {
        await axios.delete(`${config.apiUrl}/user/remove/${id}`);
        fetchData();
        Swal.fire({
          icon: "success",
          title: "ลบข้อมูลเรียบร้อย",
        });
      }
    } catch (error: any) {
      Swal.fire({
        title: "ผิดพลาด",
        text: error.message,
        icon: "error",
      });
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold pb-3 border-b-2 border-blue-500 text-blue-500">
        ผู้ใช้งาน
      </h1>
      <div>
        <button
          className="bg-blue-500 text-white rounded-md p-2 hover:bg-blue-800 mt-2 cursor-pointer"
          onClick={() => {
            setId("");
            setName("");
            setUsername("");
            setPassword("");
            setPasswordConfirm("");
            setLevel("user");
            handleOpenModal();
          }}
        >
          <i className="fa-solid fa-plus mr-2"></i>
          เพิ่มผู้ใช้งาน
        </button>

        <table className="table mt-5  ">
          <thead>
            <tr>
              <th className="text-left">ชื่องานผู้ใช้งาน</th>
              <th className="text-left">username</th>
              <th className="text-left">level</th>
              <th className="w-15"></th>
            </tr>
          </thead>

          <tbody>
            {users.map((user: any) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.username}</td>
                <td>{user.level}</td>
                <td className="text-center flex">
                  <button
                    className="btn-edit mr-2"
                    onClick={() => handleEdit(user.id)}
                  >
                    <i className="fa-solid fa-pen-to-square"></i>
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(user.id)}
                  >
                    <i className="fa-solid fa-trash"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <Modal
          title="เพิ่มผู้ใช้งาน"
          isOpen={isShowModal}
          onClose={handleCloseModal}
        >
          <div>
            <div>ผู้ใช้งาน</div>
            <input value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div>
            <div>username</div>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div>
            <div>password</div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div>
            <div>Confirm Password</div>
            <input
              type="password"
              value={passwordConfirm}
              onChange={(e) => setPasswordConfirm(e.target.value)}
            />
          </div>
          <div>
            <div>ระดับผู้ใช้งาน</div>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="form-control"
            >
              {levelList.map((item: any) => (
                <option value={item} key={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div className="mt-4 text-center">
            <button
              className="bg-blue-500 text-white rounded-md p-2 hover:bg-blue-800 mt-2 cursor-pointer"
              onClick={handleSave}
            >
              <i className="fa-solid fa-save mr-2"></i>
              เพิ่มผู้ใช้งาน
            </button>
          </div>
        </Modal>
      </div>
    </div>
  );
}
