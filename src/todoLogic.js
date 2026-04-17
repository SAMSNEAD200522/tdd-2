function createItem(id, todo, note = '', icon = '', bookmark = '', completed = false) {
  return { id, todo, note, icon, bookmark, completed }
}

function countTodosLeft(items = []) {
  return items.filter((item) => item.completed === false).length
}

function getItemById(items = [], id) {
  return items.find((item) => item.id === id) || null
}

function updateItem(items = [], id, updates = {}) {
  const item = items.find((i) => i.id === id)
  if (!item) {
    return null
  }
  return Object.assign(item, updates)
}

function removeCompleted(items = []) {
  return items.filter((item) => item.completed === false)
}

function clearCompletedIds(items = [], completedIds = []) {
  return items.filter((item) => !completedIds.includes(item.id))
}

module.exports = {
  createItem,
  countTodosLeft,
  getItemById,
  updateItem,
  removeCompleted,
  clearCompletedIds,
}
