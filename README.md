
# User Management with React (CRUD and useEffect)

## Session Objective

After this session, students will be able to:

* Navigate between pages using `useNavigate`
* Understand and use `useEffect`
* Manage state with `useState`
* Display dynamic data in a table
* Perform CRUD operations (Create, Read, Update, Delete)

## Application Flow

1. User logs in
2. On success, redirect to `/users`
3. User Management page loads
4. Users are initialized using `useEffect`
5. Data is displayed in a table
6. User actions include add, edit, and delete

## Project Structure

```
src/
├── pages/
│   └── UserManagement.jsx
├── components/
│   ├── UserForm.jsx
│   └── UserTable.jsx
├── data/
│   └── mockUsers.js
```

## Navigation with useNavigate

### What it is

`useNavigate` is a hook from React Router used to programmatically change routes.

### Why we need it

To move users between pages after actions such as login or form submission.

### When to use it

* After successful login
* After submitting a form
* When redirecting users based on conditions

### How to use it

```jsx
import { useNavigate } from "react-router-dom";

const navigate = useNavigate();

async function handleSubmit(e) {
  e.preventDefault();
  const res = await login(email, password);

  if (res.data) {
    navigate("/users");
  }
}
```

## State Management with useState

### What it is

`useState` is a React hook used to store and manage data inside a component.

### Why we need it

To keep track of dynamic data and update the UI automatically when the data changes.

### When to use it

* Storing user data
* Managing form inputs
* Tracking UI state (loading, errors, etc.)

### How to use it

```jsx
const [users, setUsers] = useState([]);
```

* `users` holds the data
* `setUsers` updates the data and re-renders the UI

## Using useEffect

### What it is

`useEffect` is a hook used to perform side effects in a component.

### Why we need it

To run code after the component renders, such as fetching or initializing data.

### When to use it

* Fetching data from an API
* Initializing state
* Running logic after render

### How to use it

```jsx
useEffect(() => {
  fetchusers;
}, [data]);
```

* Runs after the component mounts
* `[]` ensures it runs only once

## Displaying Data with map()

### What it is

`.map()` is a JavaScript method used to iterate over arrays and return elements.

### Why we need it

To render lists of data dynamically in React.

### When to use it

* Rendering tables
* Displaying lists of items
* Showing repeated UI elements

### How to use it

```jsx
<tbody>
  {users.map((user) => (
    <tr key={user.id}>
      <td>{user.id}</td>
      <td>{user.fullname}</td>
      <td>{user.email}</td>
      <td>{user.role}</td>
    </tr>
  ))}
</tbody>
```

* Each element must have a unique `key`

## Total Users Count

### What it is

A derived value calculated from the state.

### Why we need it

To provide summary information to users.

### When to use it

* Dashboards
* Statistics
* UI summaries

### How to use it

```jsx
<p>Total Users: {users.length}</p>
```

## Add User (Create)

### What it is

Adding a new item to the existing state.

### Why we need it

To allow users to create new records.

### When to use it

* Form submissions
* Adding new entries

### How to use it

```jsx
function addUser(newUser) {
  setUsers((prev) => {
    const nextId = prev.length
      ? Math.max(...prev.map((u) => u.id)) + 1
      : 1;

    return [...prev, { id: nextId, ...newUser }];
  });
}
```

* Uses a new array (immutable update)

## Edit User (Update)

### What it is

Modifying an existing item in the state.

### Why we need it

To update existing data without affecting other items.

### When to use it

* Editing forms
* Updating user information

### How to use it

```jsx
function updateUser(id, updatedFields) {
  setUsers((prev) =>
    prev.map((user) =>
      user.id === id
        ? { ...user, ...updatedFields }
        : user
    )
  );
}
```

* Only the matching user is updated

## Delete User (Delete)

### What it is

Removing an item from the state.

### Why we need it

To allow removal of unwanted or outdated data.

### When to use it

* Deleting records
* Removing items from a list

### How to use it

```jsx
function deleteUser(id) {
  setUsers((prev) =>
    prev.filter((user) => user.id !== id)
  );
}
```

```jsx
<button onClick={() => deleteUser(user.id)}>
  Delete
</button>
```

* Removes the selected user by ID

## Component Responsibilities

| Component      | Responsibility            |
| -------------- | ------------------------- |
| UserManagement | State and logic           |
| UserForm       | Add/Edit user input       |
| UserTable      | Display users and actions |

---

## Key Concepts

* State should not be mutated directly
* `useEffect` handles side effects
* `.map()` renders lists dynamically
* `filter()` removes items
* `key` is required when rendering lists

## Practice Exercises

1. Add a `phone` field to users
2. Display user roles in the table
3. Add confirmation before deleting a user
4. Show total user count in the header

## Summary

* Navigation connects pages
* `useEffect` loads data on mount
* State controls UI updates
* CRUD operations modify state dynamically
* Component separation improves code organization
