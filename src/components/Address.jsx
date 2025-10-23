import React from 'react'

const Address = () => {
    const address = "บ้านเลขที่13 หมู่1 ต.ดอนรวก อ.ดอนตูม จ.นครปฐม ตำบลดอนรวก, อำเภอดอนตูม, จังหวัดนครปฐม, 73150";
    return (
        <>
            <div className="shadow-md rounded-md border border-yellow-400">
                <div className="text-lg rounded-t-md shadow text-center bg-yellow-300">Address</div>
                <ul className="p-2 list-item">
                    <li>ที่อยู่: {address}</li>
                </ul>
            </div>
        </>
    )
}

export default Address