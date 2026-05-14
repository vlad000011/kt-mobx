import { useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useStore } from '../store/StoreContext'

function NewStudentForm() {
  const { studentsStore, teachersStore } = useStore()

  const [name, setName] = useState('')
  const [surname, setSurname] = useState('')

  const addStudent = async () => {
    await studentsStore.addStudent({
      id: crypto.randomUUID(),
      name,
      surname,
      votes: {
        leader: 0,
        captain: 0,
      },
      teacher: teachersStore.items[0]?.id,
    })

    setName('')
    setSurname('')
  }

  return (
    <div>
      <input value={name} onChange={e => setName(e.target.value)} placeholder='name' />
      <input value={surname} onChange={e => setSurname(e.target.value)} placeholder='surname' />
      <button onClick={addStudent}>Add</button>
    </div>
  )
}

export default observer(NewStudentForm)
