import { makeAutoObservable, runInAction } from 'mobx'
import { client } from '../api/client'

export default class StudentsStore {
  items = []
  status = 'idle'
  error = null

  constructor(rootStore) {
    this.rootStore = rootStore
    makeAutoObservable(this)
  }

  async fetchStudents() {
    this.status = 'loading'

    try {
      const response = await client.get('/fakeApi/students')

      runInAction(() => {
        this.items = response.data
        this.status = 'succeeded'
      })
    } catch (error) {
      runInAction(() => {
        this.status = 'failed'
        this.error = error.message
      })
    }
  }

  async addStudent(student) {
    const response = await client.post('/fakeApi/students', student)
    this.items.push(response.data)
  }

  getStudentById(id) {
    return this.items.find(s => s.id === id)
  }

  studentUpdated(updatedStudent) {
    const index = this.items.findIndex(s => s.id === updatedStudent.id)
    if (index !== -1) {
      this.items[index] = updatedStudent
    }
  }

  voteClicked(studentId, voteName) {
    const student = this.items.find(s => s.id === studentId)
    if (student) {
      student.votes[voteName]++
    }
  }
}
