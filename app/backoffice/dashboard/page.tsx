"use client";
//50
import axios from "axios";
import { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"; // npm i recharts
import { config } from "../../config";
import Swal from "sweetalert2";

export default function Page() {
  const [data, setData] = useState<any[]>([]);
  const [totalIncome, setTotalIncome] = useState(0); //รายได้ทั้งหมด
  const [totalRepair, setTotalRepair] = useState(0); //รายได้จากการซ่อม
  const [totalSale, setTotalSale] = useState(0); //รายได้จากการขาย
  const [listYears, setListYears] = useState<any[]>([]); //ปีที่ผ่านมา
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear()); //ปีปัจจุบัน

  useEffect(() => {
    const prevYear = new Date().getFullYear() - 5;
    const years = Array.from({ length: 6 }, (_, index) => prevYear + index);
    setListYears(years);
    
    fetchData();
    renderChart();
  }, []);

  // ฟังก์ชันสำหรับดึงข้อมูลรายได้ทั้งหมด
  const fetchData = async () => {
    try {
      const res = await axios.get(
        `${config.apiUrl}/sell/dashboard/${currentYear}`,
      );
      // ดึงข้อมูลรายได้ทั้งหมด
      setTotalIncome(res.data.income || 0);
      setTotalRepair(res.data.countRepair || 0);
      setTotalSale(res.data.countSell || 0);
    } catch (err: any) {
      Swal.fire({
        icon: "error",
        title: "ผิดพลาด",
        text: err.message,
      });
    }
  };



  const renderChart = () => {
    const months = [
      "มกราคม",
      "กุมภาพันธ์",
      "มีนาคม",
      "เมษายน",
      "พฤษภาคม",
      "มิถุนายน",
      "กรกฎาคม",
      "สิงหาคม",
      "กันยายน",
      "ตุลาคม",
      "พฤศจิกายน",
      "ธันวาคม",
    ];
    // สุ่มการขายแต่ละเดือน ยังไม่มีการขายจริง
    const data = months.map((month, index) => ({
      name: month,
      income: Math.floor(Math.random() * 10000), // random ข้อมูลสำหรับการแสดงผล
    }));
    setData(data);
  };

  // ฟังก์ชันสำหรับแสดงตารางข้อมูล รายได้แต่ละเดือน
  const box = (color: string, title: string, value: string) => {
    return (
      <div
        className={`flex flex-col gap-4 items-end w-full ${color} p-4 rounded-lg text-white`}
      >
        <div className="text-2xl">{title}</div>
        <div className="text-4xl">{value}</div>
      </div>
    );
  };

  return (
    <div>
      <h1 className="text-2xl font-bold pb-3 border-b-2 border-blue-500 text-blue-500 mb-5">
        Dashboard
      </h1>
      <div className="flex gap-4 mb-3 items-center">
        <div className="w-13 text-right">เลือกปี</div>
        <select
          value={currentYear}
          onChange={(e) => setCurrentYear(parseInt(e.target.value))}
          className="form-control"
          style={{ width: "200px" }}
        >
          {listYears.map((year, index) => (
            <option key={index} value={year}>
              {year}
            </option>
          ))}
        </select>
        <button
          className="btn flex items-center "
          onClick={() => {
            fetchData();
            renderChart();
          }}
        >
          <i className="fa-solid fa-magnifying-glass mr-3"></i>
          แสดงรายการ
        </button>
      </div>
      <div className="flex gap-4 mt-5">
        {box(
          "bg-blue-500",
          "ยอดขายทั้งหมด",
          totalIncome.toLocaleString() + " บาท",
        )}
        {box(
          "bg-green-500",
          "งานรับซ่อม",
          totalRepair.toLocaleString() + " งาน",
        )}
        {box("bg-red-500", "รายการขาย", totalSale.toLocaleString() + " รายการ")}
      </div>
      <div className="text-2xl font-bold pb-3 border-b-2 border-blue-500 text-blue-500 mt-5">
        รายได้แต่ละเดือน
      </div>
      <div className="mt-5  ">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip
              formatter={(value: any) =>
                value.toLocaleString("th-TH", {
                  style: "currency",
                  currency: "THB",
                })
              }
            />
            <Legend />
            <Bar dataKey="income" fill="blue " />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
