import StudentsStore from './StudentsStore'
import TeachersStore from './TeachersStore'

export default class RootStore {
  constructor() {
    this.studentsStore = new StudentsStore(this)
    this.teachersStore = new TeachersStore(this)
  }
}
