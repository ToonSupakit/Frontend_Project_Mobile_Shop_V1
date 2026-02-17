"use client";

import { useState, useEffect, use } from "react";
import { config } from "@/app/config";
import axios from "axios";
import Swal from "sweetalert2";
import dayjs from "dayjs";
import { useRouter } from "next/navigation";

export default function Page() {
    const [sellList, setSellList] = useState<any[]>([])
    const router = useRouter()

    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = async () => {
        try {
            const res = await axios.get(`${config.apiUrl}/sell/history`)
            setSellList(res.data)
        } catch (error: any) {
            Swal.fire({
                icon: 'error',
                title: 'เกิดข้อผิดพลาด',
                text: error.message
            })

        }
    }
    return (
        <div>
            <div >
                <div className="text-2xl font-bold pb-3 border-b-2 border-blue-500 text-blue-500">ประวัติการขาย</div>
            </div>

            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th className="text-left">วันที่</th>
                        <th className="text-left">รายการ</th>
                        <th className="text-left">ราคา</th>
                        <th className="text-left">พิมพ์บิล</th>
                    </tr>
                </thead>

                <tbody>
                    {sellList.map((item: any, index: number) => (
                        <tr key={index}>
                            <td>{dayjs(item.createdAt).format('DD/MM/YYYY')}</td>
                            <td>{item.product.name}</td>
                            <td>{item.price.toLocaleString()}</td>
                            <td className="text-left">
                                <a target="_blank" className="bg-blue-500 text-white rounded-md p-2 hover:bg-blue-700 cursor-pointer"
                                 href={`/backoffice/sell/print?id=${item.id}`}>
                                <i className="fa-solid fa-print mr-2"></i>
                                พิมพ์บิล 
                                </a>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

