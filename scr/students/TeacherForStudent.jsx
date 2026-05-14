import { observer } from 'mobx-react-lite'
import { useStore } from '../store/StoreContext'

function TeacherForStudent({ student }) {
  const { teachersStore } = useStore()

  const teacher = teachersStore.items.find(t => t.id === student.teacher)

  return <span>{teacher ? teacher.name : 'No teacher'}</span>
}

export default observer(TeacherForStudent)
