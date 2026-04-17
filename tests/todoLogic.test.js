const {
  createItem,
  countTodosLeft,
  getItemById,
  updateItem,
  removeCompleted,
  clearCompletedIds,
} = require('../src/todoLogic')

describe('todoLogic', () => {
  const exampleItems = [
    { id: 1, todo: 'a', completed: false },
    { id: 2, todo: 'b', completed: true },
    { id: 3, todo: 'c', completed: false },
  ]

  test('createItem returns a complete item object', () => {
    const item = createItem(100, 'Test todo', 'note', 'high', 'bookmark-container', false)
    expect(item).toEqual({
      id: 100,
      todo: 'Test todo',
      note: 'note',
      icon: 'high',
      bookmark: 'bookmark-container',
      completed: false,
    })
  })

  test('countTodosLeft returns only unfinished items', () => {
    expect(countTodosLeft(exampleItems)).toBe(2)
  })

  test('getItemById returns the matching item or null', () => {
    expect(getItemById(exampleItems, 3)).toEqual({ id: 3, todo: 'c', completed: false })
    expect(getItemById(exampleItems, 999)).toBeNull()
  })

  test('updateItem mutates only the matching item', () => {
    const items = exampleItems.map((item) => ({ ...item }))
    const updated = updateItem(items, 1, { todo: 'updated', completed: true })
    expect(updated).toEqual({ id: 1, todo: 'updated', completed: true })
    expect(items[0].todo).toBe('updated')
  })

  test('removeCompleted removes finished items', () => {
    const filtered = removeCompleted(exampleItems)
    expect(filtered).toHaveLength(2)
    expect(filtered.some((item) => item.completed === true)).toBe(false)
  })

  test('clearCompletedIds removes items whose ids are completed', () => {
    const cleaned = clearCompletedIds(exampleItems, [2])
    expect(cleaned).toHaveLength(2)
    expect(cleaned.find((item) => item.id === 2)).toBeUndefined()
  })
})
