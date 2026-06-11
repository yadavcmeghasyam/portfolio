import React from 'react'
import styles from './Skills.module.css'

const skillsData = [
  { title: 'HTML', description: 'Building structured web pages' },
  { title: 'CSS', description: 'Designing beautiful layouts' },
  { title: 'JavaScript', description: 'Adding basic interactivity' },
]

function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <h2>My Skills</h2>
      <div className={styles.cardRow}>
        {skillsData.map((skill) => (
          <div key={skill.title} className={styles.card}>
            <h3>{skill.title}</h3>
            <p>{skill.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
