import { generateClient } from "aws-amplify/data";

function getClient() {
  return generateClient();
}
export async function getTodos() {
  const client = getClient();

  const result = await client.models.Todo.list();

  console.log(JSON.stringify(result.errors, null, 2));

  return result.data;
}
export async function createTodo(title) {
  const client = getClient();

  const result = await client.models.Todo.create({
    title,
    done: false,
  });

  return result.data;
}
export async function updateTodo(id, done) {
  const client = getClient();

  const result = await client.models.Todo.update({
    id,
    done,
  });

  return result.data;
}

export async function deleteTodo(id) {
  const client = getClient();

  await client.models.Todo.delete({
    id,
  });
}
