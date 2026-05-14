import { observer } from 'mobx-react-lite'
import { useStore } from '../store/StoreContext'

function UserVotes({ student }) {
  const { studentsStore } = useStore()

  return (
    <div>
      <button onClick={() => studentsStore.voteClicked(student.id, 'leader')}>
        Leader {student.votes.leader}
      </button>

      <button onClick={() => studentsStore.voteClicked(student.id, 'captain')}>
        Captain {student.votes.captain}
      </button>
    </div>
  )
}

export default observer(UserVotes)
