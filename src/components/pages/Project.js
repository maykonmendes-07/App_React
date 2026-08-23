import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Loading from '../Layout/Loading'
import Container from '../Layout/Container'
import Projects from './Projects'
import styles from './Project.module.css'

function Project() {
    const { id } = useParams()

    const [project, setProject] = useState({})
    const[showProjectForm, setShowProjectForm]= useState(false)

    useEffect(() => {
        if (!id) return 

        setTimeout(() => {
             fetch(`http://localhost:5000/projects/${id}`, { 
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        })
        .then((resp) => resp.json())
        .then((data) => {
            setProject(data)
        })
        .catch((err) => console.log(err))
        },300)

    }, [id])
    
    function toggleProjectForm(){
        setShowProjectForm(!showProjectForm)

    }

   return (
    <>
        {project.name ? (
            <div className={styles.project_details}>
                <Container customClass="column">
                    <div className={styles.details_container}>
                        {/* CORRIGIDO: mudado para 'project.name' com 'p' minúsculo */}
                        <h1>Projeto: {project.name}</h1>
                        <button className={styles.btn} onClick={toggleProjectForm}>
                            {!showProjectForm ? 'Editar Projeto' : 'Fechar'}
                        </button>
                    </div>
                    
                    {!showProjectForm ? (
                        <div className={styles.project_info}>
                            <p>
                                {/* CORRIGIDO: removido o R$ daqui */}
                                <span>Categoria:</span> {project.category?.name}
                            </p>
                            <p>
                                {/* AJUSTADO: adicionado o R$ no lugar correto (Orçamento) */}
                                <span>Total de Orçamento:</span> R$ {project.budget}
                            </p>
                            <p>
                                <span>Total utilizado:</span> R$ {project.cost}
                            </p>
                        </div>
                    ) : (
                        <div className={styles.project_info}>
                            <p>Detalhes do Projeto</p>
                        </div>
                    )}
                </Container>
            </div>
        ) : (
            <Loading />
        )}
    </>
)

}

export default Project
