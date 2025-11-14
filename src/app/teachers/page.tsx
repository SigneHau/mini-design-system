// app/instructors/page.tsx

import Link from "next/link";


const teachers= [
    { id: "1", title: "John James" },
    { id: "2", title: "Hanne Larsen " },
    { id: "3", title: "Per Sørensen" },

];


export default function TeacherPage() {
    return (

        <>
            <h1>Teachers</h1>
            <ul>
                {teachers.map((c) => (
                    <li key={c.id}>
                        <Link href={`/teachers/${c.id}`}>{c.title}</Link>
                    </li>
                ))}
            </ul>
        </>
    );
}