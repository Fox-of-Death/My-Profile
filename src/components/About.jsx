import React from 'react'

const About = () => {
    const name = "นายวีรยุทธ เปลี่ยนแก้ว";
    const age = "19";
    const weight = "40";
    const height = "175";
    const education = "ปวส .1";
    return (
        <>
            <div className="shadow-md rounded-md border border-green-400">
                <div className="text-lg rounded-t-md shadow text-center bg-green-300">About</div>
                <ul className="p-2 list-item">
                    <li>ชื่อ: {name}</li>
                    <li>อายุ: {age}</li>
                    <li>น้ำหนัก: {weight}</li>
                    <li>สูง: {height}</li>
                    <li>ระดับการศึกษา: {education}</li>
                </ul>
            </div>
        </>
    )
}

export default About