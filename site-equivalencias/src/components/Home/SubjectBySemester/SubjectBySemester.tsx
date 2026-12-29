import  { matrizInformaticaBiomedica2023 } from "../../../data"
import type { DisciplinaDaMatriz } from "../../../data";
import SemesterCard from "../SemesterCard/SemesterCard";

const subjectPerSemester = new Map<number, DisciplinaDaMatriz[]>()

for (const subject of matrizInformaticaBiomedica2023.disciplinas) {
    if (subject.semestre === null) {
        continue
    }

    const lista: DisciplinaDaMatriz[]  = subjectPerSemester.get(subject.semestre) ?? []
    lista.push(subject)
    subjectPerSemester.set(subject.semestre, lista)
}

const orderedSemester = [...subjectPerSemester.entries()].sort(([a], [b]) => a - b)

function SubjectBySemester() {
    return (
        <section>
            <div>
                <h2>Disciplinas por semestre</h2>
                <p>Explore a matriz da Infobio</p>
            </div>
            <div>
                {orderedSemester.map(([semestre, subjects]) => (
                    <SemesterCard key={semestre} semester={semestre} subjects={subjects} />
                ))}
            </div>
        </section>
    );
}

export default SubjectBySemester