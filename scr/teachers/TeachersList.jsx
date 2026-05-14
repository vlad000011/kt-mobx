import { useEffect } from 'react'
import { observer } from 'mobx-react-lite'
import { Link } from 'react-router-dom'
import { useStore } from '../store/StoreContext'

function TeachersList() {
  const { teachersStore } = useStore()

  useEffect(() => {
    teachersStore.fetchTeachers()
  }, [])

  return (
    <div>
      {teachersStore.items.map(teacher => (
        <div key={teacher.id}>
          <Link to={`/teachers/${teacher.id}`}>
            {teacher.name}
          </Link>
        </div>
      ))}
    </div>
  )
}

export default observer(TeachersList)
