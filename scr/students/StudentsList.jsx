import { useEffect } from 'react'
import { observer } from 'mobx-react-lite'
import StudentCard from './StudentCard'
import NewStudentForm from './NewStudentForm'
import { useStore } from '../store/StoreContext'

function StudentsList() {
  const { studentsStore } = useStore()

  useEffect(() => {
    studentsStore.fetchStudents()
  }, [])

  return (
    <div>
      <NewStudentForm />
      {studentsStore.items.map(student => (
        <StudentCard key={student.id} student={student} />
      ))}
    </div>
  )
}

export default observer(StudentsList)
