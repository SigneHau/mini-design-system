// app/courses/[slug]/page.tsx

type TeacherPageProps = {
    params: { id: string };
};


const teachers = {
    "1": {
        title: "John James",
        description: "Underviser i frontend.",
    },

    "2": {
        title: "Hanne Larsen",
        description: "Underviser på UX.",
    },

    "3": {
        title: "Per Sørensen",
        description: "Underviser på datamatiker.",
    },

};


export default async function TeacherPageProps({ params }: TeacherPageProps) {
    const { id } = await params;

    const teacher = teachers[id as keyof typeof teachers];
    if (!teacher ) return <p>Not found</p>;
    return (
        <>
            <h1>{teacher.title}</h1>
            <p>{teacher.description}</p>
            <p><strong>Slug:</strong> {id}</p>
        </>

    );

}