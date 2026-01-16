import projects from "../api/project.json"

function Project() {

  return (

    <>
      <section className="section-about container">
        <h2 className="container-title">
          Projects
        </h2>

        <div className="projects-container">

          {projects.map((project) => {

            const { id, projectName, description, technologies, projectImage, gitLink } = project

            return (

              <div className="project-card" key={id}>
                <div className="project-content">
                  
                  <img className="project-image" src={projectImage} alt={projectName} />
                  
                  <div className="project-info">
                    <h3 className="project-title">{projectName}</h3>
                    
                    <p className="project-description">{description}</p>
                    
                    <div className="project-technologies">
                      {(technologies || []).map((tech, index) => (
                        <span key={index} className="tech-badge">{tech}</span>
                      ))}
                    </div>
                    
                    <div className="project-links">
                      <a href={gitLink} target="_blank" className="project-link git-link">GitHub</a>
                    </div>
                  </div>

                </div>
              </div>
            )
          })}

        </div>
      </section>
    </>
  )
}

export default Project
