import { useId } from 'react'
import { contarEquivalencias } from '../../../data'
import type { DisciplinaDaMatriz } from '../../../data/types'
import style from './SemesterCard.module.css'

interface SemesterCardProps {
    semester: number
    subjects: DisciplinaDaMatriz[]
}

function formatarEquivalencias(quantidade: number): string {
    if (quantidade === 0) return 'Sem equivalências'
    if (quantidade === 1) return '1 equivalência'
    return `${quantidade} equivalências`
}

function SemesterCard({ semester, subjects }: SemesterCardProps) {
    const headingId = useId()

    return (
        <section className={style.card} aria-labelledby={headingId}>
            <div className={style.header}>
                <h3 id={headingId} className={style.semesterTitle}>
                    {semester}º semestre
                </h3>
            </div>

            <ul className={style.list}>
                {subjects.map((subject) => {
                    const total = contarEquivalencias(subject)

                    return (
                        <li key={subject.id} className={style.row}>
                            <div className={style.subjectInfo}>
                                <p className={style.subjectName}>{subject.nome}</p>
                                <p className={style.subjectMeta}>{formatarEquivalencias(total)}</p>
                            </div>

                            <span className={style.chevron} aria-hidden="true">›</span>
                        </li>
                    )
                })}
            </ul>
        </section>
    )
}

export default SemesterCard
