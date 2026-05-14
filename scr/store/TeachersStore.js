import { makeAutoObservable, runInAction } from 'mobx'
import { client } from '../api/client'

export default class TeachersStore {
  items = []
  status = 'idle'

  constructor(rootStore) {
    this.rootStore = rootStore
    makeAutoObservable(this)
  }

  async fetchTeachers() {
    const response = await client.get('/fakeApi/teachers')

    runInAction(() => {
      this.items = response.data
      this.status = 'succeeded'
    })
  }

  getTeacherById(id) {
    return this.items.find(t => t.id === id)
  }
}
