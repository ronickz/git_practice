export function formatTask(task) {
  const state = task.done ? "completa" : "pendiente";
  return `${task.title} (${state})`;
}

export function createTask(title) {
  return {
    id: Date.now(),
    title,
    done: false
  };
}

export function countCompleted(tasks) {
  return tasks.filter((task) => task.done).length;
}
