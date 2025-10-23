import React from 'react'

const FavoriteSubjects = () => {
    const subjects = [
        "คอมพิวเตอร์",
        "ภาษาไทย",
        "อังกฤษ",
    ];

    return (
        <>
            <div className="shadow-md rounded-md border border-orange-400">
                <div className="text-lg rounded-t-md shadow text-center bg-orange-300">Favorite Subjects</div>
                <ul className="p-2 list-item">
                    {subjects.map((subject) => (
                        <li>- {subject}</li>
                    ))}
                </ul>
            </div>
        </>
    )
}

export default FavoriteSubjects