import skills from "../api/skills.json"

function Skills() {

  return (

    <>
      <section className="section-about container">
        <h2 className="container-title">
          Skills
        </h2>

        <div className="gradient-cards">

          {skills.map((skill) => {

            const { id, skillName, skillImage} = skill

            return (

              <div className="card" key={id}>
                <div className="container-card bg-blue-box">

                  <p className="card-title">{skillName}</p>
                  
                  <img className="skills-img" src={skillImage}></img>
                </div>
              </div>
            )
          })}

        </div>
      </section>
    </>
  )
}

export default Skills