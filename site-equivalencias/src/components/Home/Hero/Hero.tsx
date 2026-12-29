import style from './Hero.module.css'

function Hero() {
    return (
        <div className={style.container}>
            <div>
                <h1 className={style.title}>Consultar equivalências</h1>
                <p className={style.subtitle}>Busque uma cadeira de Informática Biomédica para ver as equivalentes em outros cursos e os horários das turmas.</p>
            </div>

            <form className={style.form}>
                <label htmlFor="subject">Nome da disciplina</label>
                <div className={style.inputs}>
                    <input type="text" id="subject" placeholder='Buscar pelo nome da disciplina' />
                    <button>Buscar</button>
                </div>
            </form>
        </div>
    );
}

export default Hero